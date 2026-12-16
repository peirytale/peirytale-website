import {idle} from '../idle.js';
import {collections, journal, labels, shelf} from '../content/workshop-collection.js';
import {teacupCopy} from '../content/teacup-dress.js';
import {AtelierLoupe} from './atelier-loupe.js';
import {bookBookmarkMarkup} from './book-bookmark.js';
import {brightenBookTexture,clearBrightenedBookTextures,getBrightenedBookTexture} from './book-tone.js';
import {paintGarment,preloadGarmentMesh,warmGarment} from './garment.js';
import {objects} from './layout.js';
import {PocketLibrary} from './pocket-library.js';
import {swatchToneKey} from './swatch-tone.js';
import './collection-viewer.css';

const original = (name, ext='webp') => import.meta.env.BASE_URL+'assets/collection-'+name+'.'+ext;
const postUrl = id => 'https://www.instagram.com/peirytale2026/p/'+id+'/';
const source = (id, label) => '<a class="original-post" target="_blank" rel="noopener noreferrer" href="'+postUrl(id)+'"><span class="post-seal" aria-hidden="true">✿</span><span>'+label+'</span><span class="post-arrow" aria-hidden="true">›</span></a>';
const motionPreference = () => matchMedia('(prefers-reduced-motion: reduce)');
const entryIndex=(items,id)=>Math.max(0,items.findIndex(item=>item.id===(shelf[id]||id)));
const hasPocketBrowse=kind=>kind==='book'||kind==='fabric';
const loupeIcon='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.3"/><path d="M12.8 12.8 17 17"/><path class="loupe-glint" d="M6.5 6.8a3.2 3.2 0 0 1 2.4-1.2"/></svg>';
const shelfIcon='<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.2" y="5.2" width="4.1" height="10" rx="1.1" transform="rotate(-10 4.2 10.2)"/><rect x="7.8" y="3.5" width="4.4" height="11.6" rx="1.1"/><rect x="13.7" y="5.2" width="4.1" height="10" rx="1.1" transform="rotate(10 15.7 10.2)"/><path d="M2 16.8h16"/></svg>';

// Keep compressed bytes, not a full set of decoded photo surfaces. Blob URLs
// also prevent a second range request when a journal video starts playing.
const cached=new Map();
const pendingDownloads=new Map();
const journalVideos=new Map();
let bookPreview;
const asset=(name,ext)=>cached.get(original(name,ext))||original(name,ext);
const bookAsset=name=>getBrightenedBookTexture(name)||asset(name);
async function loadCollectionMedia(url,signal,priority='low'){
  if(signal.aborted||cached.has(url))return cached.get(url);
  if(!pendingDownloads.has(url)){
    const request=fetch(url,{signal,priority}).then(async response=>{
      if(!response.ok)return;
      const blob=await response.blob();
      if(signal.aborted)return;
      const local=URL.createObjectURL(blob);
      cached.set(url,local);
      return local;
    }).finally(()=>pendingDownloads.delete(url));
    pendingDownloads.set(url,request);
  }
  return pendingDownloads.get(url);
}
// Start any missing entry media during the walk, reusing work already queued.
export function preloadCollectionEntry(kind,id,signal){
  const items=collections[kind],item=items[entryIndex(items,id)];
  if(item.future)return;
  const cover=loadCollectionMedia(original(item.texture||item.id+(item.video?'-poster':'')),signal,'high');
  const back=item.back&&loadCollectionMedia(original(item.back),signal,'high');
  if(kind==='book'&&!signal.aborted){
    // Retain the selected book's decoded surfaces and warm visible shelf neighbors
    // during the walk so Pocket Library opens bright with zero dim-to-bright flash.
    if(bookPreview?.id!==item.id)bookPreview={id:item.id,images:new Map()};
    const preview=bookPreview;
    const warmFace=(name,request,retain)=>request?.then(url=>{
      if(!url||signal.aborted)return;
      return brightenBookTexture(name,url).then(bright=>{
        if(!retain||!bright||signal.aborted||bookPreview!==preview||preview.images.has(bright))return;
        const image=new Image();
        preview.images.set(bright,image);
        image.src=bright;
        return image.decode().catch(()=>preview.images.delete(bright));
      });
    }).catch(()=>{/* The viewer can still use the cover URL directly. */});
    warmFace(item.texture,cover,true);
    warmFace(item.back,back,true);
    const idx=entryIndex(items,id);
    for(const offset of [-1,1,-2,2,-3,3]){
      const neighbor=items[idx+offset];
      if(!neighbor||signal.aborted)continue;
      warmFace(neighbor.texture,loadCollectionMedia(original(neighbor.texture),signal,'low'),false);
    }
    return;
  }
  Promise.all([cover,back]).then(([local])=>{
    if(!local||signal.aborted)return;
    if(kind==='dress')return warmGarment(item.id,local);
    // Decode only the selected journal photograph or swatch during the walk.
    const image=new Image();
    image.src=local;
    return image.decode();
  }).catch(()=>{/* The original URLs remain available to the viewer. */});
}
function setJournalSources(video,id){
  for(const ext of ['webm','mp4']){
    const source=document.createElement('source');source.src=asset(id,ext);source.type='video/'+ext;video.append(source);
  }
}
function warmJournalVideo(item){
  if(journalVideos.has(item.id))return;
  const video=document.createElement('video');
  video.playsInline=true;video.muted=true;video.defaultMuted=true;video.preload='auto';video.tabIndex=0;
  setJournalSources(video,item.id);
  journalVideos.set(item.id,video);video.load();
}
export async function warmCollections(signal){
  if(signal.aborted)return;
  // Geometry can be built in the worker while the fabric downloads.
  for(const item of collections.dress)preloadGarmentMesh(item.id);
  signal.addEventListener('abort',()=>{
    bookPreview=null;
    for(const video of journalVideos.values()){video.pause();video.replaceChildren();video.load();}
    journalVideos.clear();
    for(const url of cached.values())URL.revokeObjectURL(url);
    cached.clear();
    clearBrightenedBookTextures();
  },{once:true});
  const queue=new Set(),shelves=Object.entries(collections);
  const length=Math.max(...shelves.map(([,items])=>items.length));
  const ext=document.createElement('video').canPlayType('video/webm')?'webm':'mp4';
  const clips=new Map(collections.machine.filter(item=>item.video).map(item=>[original(item.id,ext),item]));
  const enqueue=item=>{
    if(!item||item.future||item.video)return;
    queue.add(original(item.texture||item.id));
    if(item.back)queue.add(original(item.back));
  };
  // Prioritize what a click on the illustrated room can open immediately.
  // Interleave the shelves so featured swatches start before the full book list ends,
  // while keeping the full 108-swatch archive lazy-loaded on demand.
  const MAX_WARM_SWATCHES=12;
  const entries=shelves.map(([kind,items])=>[...new Set(objects.filter(object=>object.kind===kind)
    .map(object=>items[entryIndex(items,object.id)]))]);
  for(let i=0;i<Math.max(...entries.map(items=>items.length));i++){
    for(const items of entries)enqueue(items[i]);
  }
  for(let i=0;i<length;i++){
    for(const [kind,items] of shelves){
      const limit=kind==='fabric'?Math.min(items.length,MAX_WARM_SWATCHES):items.length;
      if(i>=limit)continue;
      enqueue(items[i%2?limit-Math.ceil(i/2):i/2]);
    }
  }
  const photos=queue.values();
  const videos=Array.from(clips).flatMap(([url,item])=>[original(item.id+'-poster'),url]);
  async function download(jobs){
    for(const url of jobs){
      if(signal.aborted)return;
      try{
        const local=await loadCollectionMedia(url,signal);
        if(!local||signal.aborted)continue;
        // Keep book covers compressed until selection. Bulk tone correction
        // can block the first room gesture even after a download has yielded.
        // The selected cover is prepared during the walk, or before a turn.
        await idle();
        if(signal.aborted)return;
        if(clips.has(url))warmJournalVideo(clips.get(url));
        for(const item of collections.dress){
          if(!item.future&&original(item.texture)===url)warmGarment(item.id,local).catch(console.warn);
        }
      }catch{/* The original URL remains available on demand. */}
    }
  }
  // Keep one slot for video so its larger transfers do not hold up the books,
  // swatches and the two existing garment models.
  await Promise.all([download(photos),download(photos),download(photos),download(videos)]);
  const future=collections.dress.find(item=>item.future);
  if(future&&!signal.aborted)warmGarment(future.id,null).catch(console.warn);
}

export class CollectionViewer {
  constructor(stage, {onClose, onOutfit, fallback=false}) {
    this.onClose=onClose;
    this.motionPreference=motionPreference();
    this.stopOpening=()=>this.opening?.cancel();
    this.onMotionChange=event=>{
      if(!event.matches)return;
      this.closing?.finish();
      this.stopOpening();
      this.turn?.animations.forEach(a=>a.finish());
    };
    this.motionPreference.addEventListener('change',this.onMotionChange);
    this.layer=document.createElement('div');
    this.layer.className='collection-layer';
    this.layer.hidden=true;
    stage.append(this.layer);
    this.layer.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="collection-heading" class="collection-panel '+(fallback?'workshop-fallback-description':'workshop-description')+'"></section>';
    this.panel=this.layer.firstElementChild;
    this.observer=new ResizeObserver(()=>this.queuePaint());
    this.layer.addEventListener('click',event=>{
      if(event.target===this.layer||event.target.closest('[data-workshop=close]'))return this.dismiss();
      if(this.closing)return;
      const button=event.target.closest('button');
      if(!button)return;
      if(button.hasAttribute('data-play-film')){
        const video=button.closest('figure').querySelector('video');
        video.play().catch(()=>{video.controls=true;button.hidden=true;video.focus();});
      }
      if(button.hasAttribute('data-step')){
        if(this.browseMode)this.pocket?.step(Number(button.dataset.step));
        else this.step(Number(button.dataset.step));
      }
      if(button.hasAttribute('data-collection-browse'))this.setBrowseMode(true);
      if(button.hasAttribute('data-collection-inspect'))this.setBrowseMode(false);
      if(button.hasAttribute('data-loupe-toggle'))this.toggleLoupe();
      if(button.hasAttribute('data-loupe-side'))this.setLoupeSide(button.dataset.loupeSide);
      if(button.hasAttribute('data-teacup-outfit'))onOutfit();
      if(button.hasAttribute('data-rotate')){
        const view=button.closest('.object-figure').querySelector('[data-view]');
        this.rotate(Number(view.dataset.view),Number(button.dataset.rotate)*.18,0);
      }
      if(button.hasAttribute('data-reset')){
        this.poses=this.initialPoses();this.queuePaint();
      }
      if(button.hasAttribute('data-retry'))this.render();
    });
    const filmState=event=>{
      const video=event.target;
      if(video.tagName!=='VIDEO')return;
      const play=video.closest('figure')?.querySelector('[data-play-film]');
      if(!play)return;
      play.hidden=!video.paused&&!video.ended;
      video.controls=play.hidden;
      if(play.hidden&&document.activeElement===play)video.focus({preventScroll:true});
      if(!play.hidden&&document.activeElement===video)play.focus({preventScroll:true});
    };
    for(const event of ['play','pause','ended'])this.layer.addEventListener(event,filmState,true);
    this.layer.addEventListener('keydown',e=>{
      if(e.key==='Tab'){
        const stops=[...this.panel.querySelectorAll('button:enabled,a[href],[tabindex="0"]')]
          .filter(el=>!el.closest('[inert],[aria-hidden="true"]')&&el.getClientRects().length);
        const first=stops[0],last=stops.at(-1);
        if(e.shiftKey?document.activeElement===first:document.activeElement===last){
          e.preventDefault();
          (e.shiftKey?last:first)?.focus({preventScroll:true});
        }
        return;
      }
      if(e.key==='Escape'){
        e.preventDefault();e.stopPropagation();
        if(this.loupeOpen){
          this.toggleLoupe(false);
          this.panel.querySelector('[data-loupe-toggle]')?.focus({preventScroll:true});
          return;
        }
        this.dismiss();return;
      }
      if(e.target.closest('.loupe-canvas'))return;
      const view=e.target.closest('[data-view]');
      if(view){
        const move={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.14],ArrowDown:[0,.14]}[e.key];
        if(move){e.preventDefault();e.stopPropagation();this.rotate(Number(view.dataset.view),...move);return;}
        if(e.key==='Home'){e.preventDefault();this.poses[+view.dataset.view]=this.initialPoses()[+view.dataset.view];this.queuePaint();}
      }
      if(this.browseMode&&!e.target.closest('.pocket-range')){
        if(['ArrowRight','ArrowLeft'].includes(e.key)){
          e.preventDefault();e.stopPropagation();this.pocket?.step(e.key==='ArrowRight'?1:-1);
        }
        return;
      }
      if(!e.target.closest('video')&&['ArrowRight','ArrowLeft'].includes(e.key)){
        e.preventDefault();e.stopPropagation();this.step(e.key==='ArrowRight'?1:-1);
      }else if(e.target.closest('video'))e.stopPropagation();
    });
    this.layer.addEventListener('pointerdown',e=>{
      if(this.loupeOpen)return;
      const view=e.target.closest('[data-view]');
      if(!view||e.button!==0||!e.isPrimary)return;
      this.drag={id:e.pointerId,view:Number(view.dataset.view),x:e.clientX,y:e.clientY};
      view.setPointerCapture(e.pointerId);
    });
    this.layer.addEventListener('pointermove',e=>{
      const drag=this.drag;
      if(drag?.id!==e.pointerId)return;
      this.rotate(drag.view,(e.clientX-drag.x)*.014,(e.clientY-drag.y)*.009);
      drag.x=e.clientX;drag.y=e.clientY;
    });
    this.layer.addEventListener('lostpointercapture',()=>{this.drag=null;});
  }
  dismiss(){
    if(this.closing)return;
    if(!this.origin||motionPreference().matches){this.onClose();return;}
    this.stopOpening();this.cancelTurn();this.stopMedia();
    const box=this.panel.getBoundingClientRect();
    const dx=this.origin.x-box.left-box.width/2,dy=this.origin.y-box.top-box.height/2;
    const animation=this.panel.animate([{opacity:1,transform:'none'},
      {opacity:0,transform:`translate(${dx}px,${dy}px) scale(.08)`}],
      {duration:260,easing:'cubic-bezier(.55,.04,.83,.5)',fill:'forwards'});
    this.closing=animation;
    animation.finished.then(()=>{
      if(this.closing!==animation)return;
      this.closing=null;this.onClose();animation.cancel();
    }).catch(()=>{});
  }
  cancelClosing(){this.closing?.cancel();this.closing=null;}
  revealFrom(origin,box){
    this.stopOpening();
    if(!box)return;
    const dx=origin.x-box.left-box.width/2,dy=origin.y-box.top-box.height/2;
    const tilt=Math.max(-2,Math.min(2,dx/135));
    this.opening=this.panel.animate([
      {transform:'translate('+dx+'px,'+dy+'px) scale(.08) rotate('+tilt+'deg)',opacity:.88,easing:'ease-in'},
      {offset:.30,transform:'translate('+dx*.92+'px,'+(dy*.92-8)+'px) scale(.29) rotate('+tilt*.8+'deg)',opacity:1,
       easing:'cubic-bezier(.28,.55,.22,1)'},
      {offset:.84,transform:'translate(0,-2px) scale(1.01) rotate(0deg)',opacity:1,easing:'ease-out'},
      {transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1},
    ],{duration:460});
  }
  open(object,lang,outfit,locked=false,origin=null) {
    this.cancelClosing();this.origin=origin;this.cancelTurn();
    const items=collections[object.kind];
    this.object=object;this.items=items;this.index=entryIndex(items,object.id);
    this.browseMode=hasPocketBrowse(object.kind);
    this.loupeOpen=false;this.loupeSide='front';
    this.lang=lang;this.outfit=outfit;this.locked=locked;this.poses=this.initialPoses();
    this.layer.hidden=false;
    if(object.kind==='dress')this.layer.dispatchEvent(new CustomEvent('workshop:wardrobe',{bubbles:true}));
    // The grid centers its panel. Measure the layer before inserting the
    // panel content so the animation does not force layout of the new spread.
    const box=origin&&!motionPreference().matches?this.layer.getBoundingClientRect():null;
    this.render();this.revealFrom(origin,box);
    const close=this.panel.querySelector('[data-workshop=close]');
    if(!box){close.focus({preventScroll:true});return;}
    const focused=document.activeElement;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(close.isConnected&&!this.layer.hidden&&document.activeElement===focused)close.focus({preventScroll:true});
    }));
  }
  sync(visible,lang,outfit,locked=false) {
    if(!this.object)return;
    if(!visible){this.cancelClosing();this.cancelTurn();this.stopOpening();this.layer.hidden=true;this.panel.querySelector('video')?.pause();return;}
    const returning=this.layer.hidden;
    this.layer.hidden=false;
    if(this.lang!==lang){this.cancelTurn();this.lang=lang;this.render();}
    else if(returning)this.playVisibleVideo();
    this.outfit=outfit;this.locked=locked;
    const button=this.panel.querySelector('[data-teacup-outfit]');
    if(button){
      const moveFocus=outfit&&button===document.activeElement;
      button.hidden=outfit;button.disabled=outfit||locked;
      if(moveFocus)this.panel.querySelector('[data-workshop=close]').focus({preventScroll:true});
    }
    this.queuePaint();
  }
  disposeInteractions(){
    this.pocket?.dispose();this.pocket=null;
    this.loupe?.dispose();this.loupe=null;
  }
  clear(){
    this.cancelClosing();this.cancelTurn();this.stopOpening();this.disposeInteractions();
    this.layer.hidden=true;this.stopMedia();this.panel.replaceChildren();this.object=null;this.drag=null;
    this.browseMode=false;this.loupeOpen=false;this.loupeSide='front';
    this.observer.disconnect();cancelAnimationFrame(this.frame);this.frame=0;
  }
  setBrowseMode(browse){
    if(!this.object||!hasPocketBrowse(this.object.kind)||this.browseMode===browse)return;
    this.cancelTurn();
    this.browseMode=browse;
    if(browse){this.loupeOpen=false;this.loupeSide='front';}
    else{this.poses=this.initialPoses();}
    this.render();
    if(!motionPreference().matches){
      const body=this.panel.querySelector('.collection-body');
      body?.animate(
        browse
          ? [{opacity:0.25,transform:'scale(.975)'},{opacity:1,transform:'none'}]
          : [{opacity:0.25,transform:'scale(1.02)'},{opacity:1,transform:'none'}],
        {duration:220,easing:'cubic-bezier(.22,.65,.28,1)'}
      );
    }
    if(browse){
      this.panel.querySelector('.pocket-card[data-active="true"]')?.focus({preventScroll:true});
    }else{
      this.panel.querySelector('[data-collection-browse]')?.focus({preventScroll:true});
    }
  }
  toggleLoupe(force){
    if(!this.object||!hasPocketBrowse(this.object.kind)||this.browseMode)return;
    const next=typeof force==='boolean'?force:!this.loupeOpen;
    if(this.loupeOpen===next)return;
    this.cancelTurn();
    this.loupeOpen=next;
    if(next&&this.object.kind==='book'){
      const yaw=this.poses?.[0]?.[0]??0;
      this.loupeSide=Math.cos(yaw)<0?'back':'front';
    }
    this.render();
    if(next){
      requestAnimationFrame(()=>this.panel.querySelector('.loupe-canvas')?.focus({preventScroll:true}));
    }else{
      this.panel.querySelector('[data-loupe-toggle]')?.focus({preventScroll:true});
    }
  }
  setLoupeSide(side){
    if(!this.loupeOpen||this.object?.kind!=='book'||this.loupeSide===side)return;
    this.loupeSide=side==='back'?'back':'front';
    this.render();
    this.panel.querySelector('[data-loupe-side="'+this.loupeSide+'"]')?.focus({preventScroll:true});
  }
  stopMedia(root=this.panel){
    const video=root.querySelector('video');
    if(!video)return;
    video.pause();
    if(journalVideos.get(video.dataset.journalClip)===video){video.currentTime=0;return;}
    video.replaceChildren();video.removeAttribute('src');video.load();
  }
  playVisibleVideo(){
    let video=this.panel.querySelector('video');
    if(this.layer.hidden||!video)return;
    const id=this.items[this.index].id;
    const prepared=journalVideos.get(id);
    if(prepared&&prepared!==video){
      prepared.dataset.journalClip=id;prepared.poster=video.poster;
      prepared.setAttribute('aria-label',video.getAttribute('aria-label'));
      video.replaceWith(prepared);video=prepared;
    }else if(!video.firstElementChild)setJournalSources(video,id);
    video.muted=true;
    video.play().catch(()=>{
      const play=video.closest('figure')?.querySelector('[data-play-film]');
      if(play)play.hidden=false;
    });
  }
  initialPoses(){if(this.object?.kind==='book')return [[-.52,-.15]];return [[-.28,-.04]];}
  cancelTurn(){
    if(!this.turn)return;
    this.turn.outgoing.remove();
    this.stopMedia(this.turn.outgoing);
    this.turn.previousTitle?.remove();
    this.turn.previousCount?.remove();
    this.turn.heading?.style.removeProperty('opacity');
    this.turn.animations.forEach(a=>a.cancel());
    this.turn=null;
  }
  async step(delta){
    if(this.turn){
      this.turn.queued+=delta;
      return;
    }
    const body=this.panel.querySelector('.collection-body');
    const item=this.items[this.index];
    const oldCount=(this.index+1)+' / '+this.items.length;
    const oldTitle=this.panel.querySelector('h2').textContent;
    const outgoing=document.createElement('div');
    outgoing.className='collection-outgoing';
    outgoing.dataset.collection=this.object.kind;
    outgoing.dataset.item=item.id;
    if(this.object.kind==='fabric')outgoing.dataset.swatchTone=swatchToneKey(item.id);
    outgoing.inert=true;
    outgoing.setAttribute('aria-hidden','true');
    Object.assign(outgoing.style,{top:body.offsetTop+'px',left:body.offsetLeft+'px',
      width:body.offsetWidth+'px',height:body.offsetHeight+'px'});
    const figure=body.querySelector('.object-figure');
    if(figure)figure.style.background=getComputedStyle(figure).background;
    const swatchImg=body.querySelector('.cloth-study img');
    if(swatchImg)swatchImg.style.filter=getComputedStyle(swatchImg).filter;
    body.querySelector('video')?.pause();
    const scroll=body.scrollTop;
    const focusWasInBody=body.contains(document.activeElement);
    // Retain the actual painted canvas or video frame until the incoming media is ready.
    // Preserve SVG paint-server IDs (<linearGradient>/<radialGradient>) so outgoing
    // heart-metal bookmarks never lose their metallic or bead gradients mid-turn.
    outgoing.append(body);
    body.querySelectorAll('[id]').forEach(el=>{if(!el.closest('svg'))el.removeAttribute('id');});
    const turn=this.turn={outgoing,queued:0,animations:[]};
    this.index=(this.index+delta%this.items.length+this.items.length)%this.items.length;
    this.poses=this.initialPoses();
    this.render();
    this.panel.append(outgoing);
    if(focusWasInBody)this.panel.querySelector('[data-step="'+Math.sign(delta)+'"]').focus({preventScroll:true});
    const heading=this.panel.querySelector('h2');
    if(oldTitle!==heading.textContent){
      const previousTitle=document.createElement('span');
      previousTitle.className='collection-previous-title';
      previousTitle.setAttribute('aria-hidden','true');
      previousTitle.textContent=oldTitle;
      heading.parentElement.append(previousTitle);
      previousTitle.style.top=heading.offsetTop+'px';
      previousTitle.style.height=heading.offsetHeight+'px';
      turn.previousTitle=previousTitle;
      turn.heading=heading;
      heading.style.opacity='0';
    }
    const previousCount=document.createElement('span');
    previousCount.className='collection-previous-count';
    previousCount.setAttribute('aria-hidden','true');
    previousCount.textContent=oldCount;
    this.panel.querySelector('output').append(previousCount);
    turn.previousCount=previousCount;
    body.scrollTop=scroll;
    const incoming=this.panel.querySelector(':scope > .collection-body');
    const current=this.items[this.index];
    const loads=[...incoming.querySelectorAll('img')].map(img=>img.decode());
    const images=this.object.kind==='book'?[bookAsset(current.texture),bookAsset(current.back)]:
      current.video?[asset(current.id+'-poster')]:[];
    for(const url of images){const img=new Image();img.src=url;loads.push(img.decode());}
    if(this.object.kind==='book'&&!this.loupeOpen)loads.push(this.ensureBookBrightness(current,incoming));
    if(this.object.kind==='dress')loads.push(this.paintViews());
    await Promise.allSettled(loads);
    if(this.turn!==turn)return;
    if(!motionPreference().matches){
      const duration=290, easing='cubic-bezier(.22,.65,.28,1)';
      const offset=this.object.kind==='fabric'?0:12*Math.sign(delta);
      turn.animations.push(incoming.animate([{transform:'translateX('+offset+'px)'},{transform:'none'}],{duration,easing}));
      if(turn.previousTitle){
        turn.animations.push(turn.previousTitle.animate([{opacity:1},{opacity:0,offset:.46},{opacity:0}],{duration,fill:'forwards'}));
        turn.animations.push(heading.animate([{opacity:0},{opacity:0,offset:.42},{opacity:1}],{duration,fill:'forwards'}));
      }
      turn.animations.push(previousCount.animate([{opacity:1},{opacity:1,offset:.45},{opacity:0,offset:.46},{opacity:0}],{duration,fill:'forwards'}));
      const dissolve=outgoing.animate([{opacity:1,transform:'none'},
        {opacity:0,transform:'translateX('+(-offset)+'px)'}],{duration,easing,fill:'forwards'});
      turn.animations.push(dissolve);
      await dissolve.finished.catch(()=>{});
    }
    if(this.turn!==turn)return;
    const queued=turn.queued;
    this.cancelTurn();
    if(queued%this.items.length)this.step(queued);
    else{
      this.playVisibleVideo();
      if(this.loupeOpen)this.mountLoupe();
    }
  }
  counter(){
    return (this.index+1)+' / '+this.items.length+'<span class="sr-only"> · '+this.items[this.index].name[this.lang]+'</span>';
  }
  storyMarkup(item){
    const t=this.lang;
    return '<h3>'+item.title[t]+'</h3><p>'+item.note[t]+'</p>';
  }
  mediaMarkup(item){
    const t=this.lang;
    const media=item.video
      ? '<video tabindex="0" playsinline muted preload="none" poster="'+asset(item.id+'-poster')+'" aria-label="'+item.name[t]+'"></video><button type="button" data-play-film hidden aria-label="'+labels.playFilm[t]+'">▶</button>'
      : '<img alt="'+item.name[t]+'" src="'+asset(item.id)+'">';
    return media+'<figcaption>'+labels[item.mediaLabel||(item.video?'film':'photograph')][t]+' · '+item.name[t]+'</figcaption>';
  }
  rotate(index,x,y){
    const pose=this.poses[index];
    pose[0]+=x;pose[1]=Math.max(-1.15,Math.min(1.15,pose[1]+y));this.queuePaint();
  }
  loupeControlsMarkup(kind){
    const t=this.lang,open=this.loupeOpen;
    const label=open?labels.loupeClose[t]:labels.loupeOpen[t];
    const sideSwitch=kind==='book'&&open
      ? '<div class="loupe-sides" role="group"><button type="button" class="loupe-side-btn" data-loupe-side="front" aria-pressed="'+(this.loupeSide==='front')+'">'+labels.loupeFront[t]+'</button><button type="button" class="loupe-side-btn" data-loupe-side="back" aria-pressed="'+(this.loupeSide==='back')+'">'+labels.loupeBack[t]+'</button></div>'
      : '';
    return '<div class="loupe-controls"><button type="button" class="loupe-toggle" data-loupe-toggle aria-pressed="'+open+'" aria-label="'+label+'" title="'+label+'">'+loupeIcon+'<span>'+label+'</span></button>'+sideSwitch+'</div>';
  }
  view(item,index){
    const t=this.lang,kind=this.object.kind;
    if(kind==='book'&&this.loupeOpen){
      const texName=this.loupeSide==='back'?item.back:item.texture;
      const brightUrl=getBrightenedBookTexture(texName);
      const flatUrl=brightUrl||asset(texName);
      return '<figure class="object-figure is-loupe-active"><div class="loupe-book-stage"><div class="loupe-book-flat" data-side="'+this.loupeSide+'" data-item="'+item.id+'"><img src="'+flatUrl+'"'+(brightUrl?'':' data-book-tone="pending"')+' alt="'+item.name[t]+'" draggable="false"><span class="loupe-book-crease" aria-hidden="true"></span></div></div>'+this.loupeControlsMarkup('book')+'</figure>';
    }
    const caption=labels[index?'back':'front'][t];
    let content='<canvas aria-hidden="true"></canvas>';
    if(kind==='book'){
      const paper='<i class="paper-edge"></i>';
      const [yaw,pitch]=this.poses[index];
      const frontUrl=bookAsset(item.texture), backUrl=bookAsset(item.back);
      const brightReady=Boolean(getBrightenedBookTexture(item.texture)&&getBrightenedBookTexture(item.back));
      content='<div class="book-volume" aria-hidden="true"'+(brightReady?' data-book-bright="true"':'')+' style="transform:rotateX('+pitch+'rad) rotateY('+yaw+'rad)"><div class="book-cover front" style="background-image:url('+frontUrl+')"></div><div class="book-cover rear" style="background-image:url('+backUrl+')"></div><i class="book-spine" style="background-image:url('+backUrl+')"></i>'+paper+'<i class="paper-top"></i><i class="paper-bottom"></i>'+bookBookmarkMarkup(item,index)+'</div>';
    }
    const starlight=kind==='dress'?'<span class="dress-starlight" aria-hidden="true"><i></i><i></i><i></i><i></i></span>':'';
    const arrow=(direction,label)=>`<button type="button" class="object-rotate" data-rotate="${direction}" aria-label="${label[t]}"><svg viewBox="0 0 64 72" aria-hidden="true"><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19m-8-8 9 9-12 3"/></svg></button>`;
    const loupeBtn=kind==='book'?this.loupeControlsMarkup('book'):'';
    return '<figure class="object-figure">'+starlight+'<div class="object-turntable" data-view="'+index+'" tabindex="0" role="group" aria-label="'+item.name[t]+' · '+caption+'" aria-describedby="collection-rotation">'+content+'</div>'+
      '<span id="collection-rotation" class="sr-only">'+labels.rotate[t]+' · '+labels.keyboard[t]+'</span>'+arrow(-1,labels.rotateLeft)+arrow(1,labels.rotateRight)+loupeBtn+
      '<button type="button" class="object-reset" data-reset aria-label="'+labels.reset[t]+'" title="'+labels.reset[t]+'">↺</button></figure>';
  }
  mountLoupe(){
    this.loupe?.dispose();this.loupe=null;
    if(!this.loupeOpen||this.browseMode||!this.object)return;
    const kind=this.object.kind,item=this.items[this.index];
    if(kind==='fabric'){
      const stage=this.panel.querySelector(':scope > .collection-body .cloth-study');
      const img=stage?.querySelector('.swatch-mount img');
      if(!stage||!img)return;
      this.loupe=new AtelierLoupe(stage,img,{
        kind:'fabric',itemId:item.id,textureId:item.texture,
        url:asset(item.texture),alreadyBright:false,lang:this.lang,labels,fitCover:true,
      });
    }else if(kind==='book'){
      const stage=this.panel.querySelector(':scope > .collection-body .object-figure');
      const img=stage?.querySelector('.loupe-book-flat img');
      if(!stage||!img)return;
      const texName=this.loupeSide==='back'?item.back:item.texture;
      const brightUrl=getBrightenedBookTexture(texName);
      const url=brightUrl||asset(texName);
      this.loupe=new AtelierLoupe(stage,img,{
        kind:'book',itemId:item.id,textureId:texName,
        url,alreadyBright:Boolean(brightUrl),lang:this.lang,labels,fitCover:this.loupeSide==='back',
      });
      if(!brightUrl){
        brightenBookTexture(texName,asset(texName)).then(bUrl=>{
          if(!bUrl||!img.isConnected||!this.loupeOpen||this.items?.[this.index]?.id!==item.id)return;
          const activeTex=this.loupeSide==='back'?item.back:item.texture;
          if(activeTex!==texName)return;
          img.src=bUrl;
          delete img.dataset.bookTone;
          this.mountLoupe();
        }).catch(()=>{});
      }
    }
  }
  render(){
    const {lang:t,object,items,index,panel}=this,kind=object.kind,item=items[index];
    const active=document.activeElement;
    const focus=panel.contains(active)?Array.from(active.attributes).find(a=>a.name.startsWith('data-')):null;
    const model=kind==='dress'||kind==='book';
    const category=labels[kind][t], title=kind==='machine'?journal[t]:item.name[t];
    this.stopMedia();this.observer.disconnect();this.disposeInteractions();
    const control=(step,dir)=>'<button type="button" class="pager-btn" data-step="'+step+'" aria-label="'+labels[step<0?'previous':'next'][t]+'"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="'+(dir<0?'M12.5 4.5 7 10l5.5 5.5':'M7.5 4.5 13 10l-5.5 5.5')+'"/></svg></button>';
    const nav='<div class="collection-pager">'+control(-1,-1)+'<output aria-live="polite" aria-atomic="true">'+this.counter()+'</output>'+control(1,1)+'</div>';
    let body;
    if(this.browseMode&&hasPocketBrowse(kind)){
      body='<div class="pocket-host"></div>';
    }else if(model){
      body='<div class="collection-views">'+this.view(item,0)+'</div>'+
        (item.note?'<div class="collection-note"><p>'+item.note[t]+'</p></div>':'');
    }else if(kind==='fabric'){
      body='<figure class="cloth-study'+(this.loupeOpen?' is-loupe-active':'')+'"><div class="swatch-mount"><span class="swatch-pin" aria-hidden="true"></span><img src="'+asset(item.texture)+'" alt="'+item.name[t]+'"></div>'+this.loupeControlsMarkup('fabric')+'</figure>';
    }else{
      body='<div class="journal-spread"><figure class="journal-media">'+this.mediaMarkup(item)+'</figure><article class="journal-copy">'+this.storyMarkup(item)+'</article></div>';
    }
    const outfit=item.id==='dress-teacups'?'<button type="button" data-teacup-outfit '+(this.outfit?'hidden disabled':this.locked?'disabled':'')+'>'+teacupCopy[t].wear+'</button>':'';
    const originalLink=!this.browseMode&&kind!=='fabric'&&item.source?source(item.source,labels.original[t]):'';
    const inspectBtn=this.browseMode&&hasPocketBrowse(kind)
      ? '<button type="button" class="collection-inspect-btn" data-collection-inspect><span aria-hidden="true">✦</span><span>'+labels[kind==='book'?'inspectBook':'inspectFabric'][t]+'</span><span aria-hidden="true">›</span></button>'
      : '';
    const backBrowseBtn=!this.browseMode&&hasPocketBrowse(kind)
      ? '<button type="button" class="collection-browse-btn" data-collection-browse aria-label="'+labels.backToBrowse[t]+'" title="'+labels.backToBrowse[t]+'">'+shelfIcon+'<span>'+labels.quickBrowse[t]+'</span></button>'
      : '';
    panel.dataset.collection=kind;
    panel.dataset.item=item.id;
    if(kind==='fabric')panel.dataset.swatchTone=swatchToneKey(item.id);
    else delete panel.dataset.swatchTone;
    panel.dataset.viewMode=this.browseMode?'browse':'detail';
    panel.dataset.loupe=this.loupeOpen?'open':'closed';
    panel.innerHTML='<div class="collection-head"><span class="collection-category"><span aria-hidden="true">✦</span>'+category+'</span><div class="collection-head-actions">'+backBrowseBtn+'<button type="button" data-workshop="close" aria-label="'+labels.close[t]+'" title="'+labels.close[t]+'"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 5.5 14.5 14.5M14.5 5.5l-9 9"/></svg></button></div><div class="collection-title-wrap"><h2 id="collection-heading">'+title+'</h2><span class="sr-only">'+object.label[t]+'</span></div></div><div class="collection-body">'+body+'</div><div class="collection-foot">'+inspectBtn+originalLink+outfit+nav+'</div>';
    if(!this.turn)this.playVisibleVideo();
    this.views=[...panel.querySelectorAll('[data-view]')];
    if(this.browseMode&&hasPocketBrowse(kind)){
      const host=panel.querySelector('.pocket-host');
      this.pocket=new PocketLibrary(host,{
        kind,items,initialIndex:index,lang:t,labels,asset,bookAsset,
        isBookBright:name=>Boolean(getBrightenedBookTexture(name)),
        brightenBook:brightenBookTexture,
        reducedMotion:()=>motionPreference().matches,
        onSelect:nextIdx=>{
          this.index=nextIdx;
          const nextItem=this.items[nextIdx];
          panel.dataset.item=nextItem.id;
          if(kind==='fabric')panel.dataset.swatchTone=swatchToneKey(nextItem.id);
          const h2=panel.querySelector('#collection-heading');
          if(h2)h2.textContent=nextItem.name[this.lang];
          const out=panel.querySelector('.collection-pager output');
          if(out)out.innerHTML=this.counter();
        },
        onInspect:pickedIdx=>{
          this.index=pickedIdx;
          this.setBrowseMode(false);
        },
      });
    }else if(kind==='dress'){
      this.views.forEach(view=>this.observer.observe(view));
      this.queuePaint();
    }else if(kind==='book'&&!this.turn&&!this.loupeOpen){
      this.ensureBookBrightness(item,panel.querySelector('.collection-body'));
    }
    if(this.loupeOpen&&!this.turn)this.mountLoupe();
    if(focus){
      const restored=panel.querySelector('['+focus.name+'="'+CSS.escape(focus.value)+'"]');
      if(restored)restored.focus({preventScroll:true});
      else if(this.loupeOpen)panel.querySelector('.loupe-canvas,[data-loupe-toggle]')?.focus({preventScroll:true});
    }else if(this.loupeOpen&&!panel.contains(document.activeElement)){
      panel.querySelector('.loupe-canvas,[data-loupe-toggle]')?.focus({preventScroll:true});
    }
  }
  ensureBookBrightness(item,root){
    if(!item||!root)return Promise.resolve();
    const frontSrc=asset(item.texture), backSrc=asset(item.back);
    return Promise.all([
      brightenBookTexture(item.texture,frontSrc),
      brightenBookTexture(item.back,backSrc),
    ]).then(([frontUrl,backUrl])=>{
      if(!root.isConnected||this.object?.kind!=='book'||this.items?.[this.index]?.id!==item.id)return;
      const vol=root.querySelector('.book-volume');
      if(!vol)return;
      const front=vol.querySelector('.book-cover.front');
      const rear=vol.querySelector('.book-cover.rear');
      const spine=vol.querySelector('.book-spine');
      if(front&&frontUrl)front.style.backgroundImage='url('+frontUrl+')';
      if(rear&&backUrl)rear.style.backgroundImage='url('+backUrl+')';
      if(spine&&backUrl)spine.style.backgroundImage='url('+backUrl+')';
      vol.dataset.bookBright='true';
    });
  }
  queuePaint(){
    if(this.frame||this.layer.hidden||!this.views?.length)return;
    this.frame=requestAnimationFrame(()=>{
      this.frame=0;if(!this.object||this.layer.hidden)return;
      this.paintViews();
    });
  }
  paintViews(){
    const item=this.items[this.index];
    return Promise.all(this.views.map((view,i)=>{
      const [yaw,pitch]=this.poses[i];
      const volume=view.querySelector('.book-volume');
      if(volume){volume.style.transform='rotateX('+pitch+'rad) rotateY('+yaw+'rad)';return;}
      const canvas=view.querySelector('canvas');
      if(!canvas)return;
      return paintGarment(canvas,item.id,item.future?null:asset(item.texture),yaw,pitch).catch(()=>{
        if(canvas.isConnected)view.innerHTML='<span>'+labels.failed[this.lang]+'</span> <button data-retry>'+labels.retry[this.lang]+'</button>';
      });
    }));
  }
  dispose(){this.clear();this.motionPreference.removeEventListener('change',this.onMotionChange);this.layer.remove();}
}
