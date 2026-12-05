import {collections, journal, labels, shelf} from '../content/workshop-collection.js';
import {teacupCopy} from '../content/teacup-dress.js';
import {paintGarment, warmGarment} from './garment.js';
import './collection-viewer.css';

const original = (name, ext='webp') => import.meta.env.BASE_URL+'assets/collection-'+name+'.'+ext;
const postUrl = id => 'https://www.instagram.com/peirytale2026/p/'+id+'/';
const source = (id, label) => '<a class="original-post" target="_blank" rel="noopener noreferrer" href="'+postUrl(id)+'">'+label+' ↗</a>';
const motionPreference = () => matchMedia('(prefers-reduced-motion: reduce)');

// Keep compressed bytes, not a full set of decoded photo surfaces. Blob URLs
// also prevent a second range request when a journal video starts playing.
const cached=new Map();
const asset=(name,ext)=>cached.get(original(name,ext))||original(name,ext);
export async function warmCollections(signal){
  if(signal.aborted)return;
  signal.addEventListener('abort',()=>{
    for(const url of cached.values())URL.revokeObjectURL(url);
    cached.clear();
  },{once:true});
  const queue=new Set(),shelves=Object.entries(collections);
  const length=Math.max(...shelves.map(([,items])=>items.length));
  // First item on every shelf, then alternate backward and forward.
  for(let i=0;i<length;i++)for(const [kind,items] of shelves){
    if(i>=items.length)continue;
    const item=items[i%2?items.length-Math.ceil(i/2):i/2];
    if(kind==='dress'&&item.future)continue;
    queue.add(original(item.texture||item.id+(item.video?'-poster':'')));
    if(item.back)queue.add(original(item.back));
  }
  const ext=document.createElement('video').canPlayType('video/webm')?'webm':'mp4';
  for(const item of collections.machine)if(item.video)queue.add(original(item.id,ext));
  const jobs=queue.values();
  async function download(){
    for(const url of jobs){
      if(signal.aborted)return;
      try{
        const response=await fetch(url,{signal,priority:'low'});
        if(!response.ok)continue;
        const blob=await response.blob();
        if(signal.aborted)return;
        const local=URL.createObjectURL(blob);
        if(url.endsWith('.webp')){
          const image=new Image();image.src=local;
          try{await image.decode();}catch{URL.revokeObjectURL(local);continue;}
        }
        if(signal.aborted){URL.revokeObjectURL(local);return;}
        cached.set(url,local);
        for(const item of collections.dress){
          if(!item.future&&original(item.texture)===url)warmGarment(item.id,local).catch(console.warn);
        }
      }catch{/* The original URL remains available on demand. */}
    }
  }
  const future=collections.dress.find(item=>item.future);
  if(future)warmGarment(future.id,null).catch(console.warn);
  await Promise.all([download(),download()]);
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
    this.layer.innerHTML='<section role="dialog" aria-labelledby="collection-heading" class="collection-panel '+(fallback?'workshop-fallback-description':'workshop-description')+'"></section>';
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
      if(button.hasAttribute('data-step'))this.step(Number(button.dataset.step));
      if(button.hasAttribute('data-teacup-outfit'))onOutfit();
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
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();this.dismiss();return;}
      const view=e.target.closest('[data-view]');
      if(view){
        const move={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.14],ArrowDown:[0,.14]}[e.key];
        if(move){e.preventDefault();e.stopPropagation();this.rotate(Number(view.dataset.view),...move);return;}
        if(e.key==='Home'){e.preventDefault();this.poses[+view.dataset.view]=this.initialPoses()[+view.dataset.view];this.queuePaint();}
      }
      if(!e.target.closest('video')&&['ArrowRight','ArrowLeft'].includes(e.key)){
        e.preventDefault();e.stopPropagation();this.step(e.key==='ArrowRight'?1:-1);
      }else if(e.target.closest('video'))e.stopPropagation();
    });
    this.layer.addEventListener('pointerdown',e=>{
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
    if(!this.origin||motionPreference().matches||this.object?.kind==='machine'){this.onClose();return;}
    this.stopOpening();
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
  revealFrom(origin){
    this.stopOpening();
    if(!origin||motionPreference().matches)return;
    const box=this.panel.getBoundingClientRect();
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
    const items=collections[object.kind], entry=shelf[object.id]||object.id;
    this.object=object;this.items=items;this.index=Math.max(0,items.findIndex(item=>item.id===entry));
    this.lang=lang;this.outfit=outfit;this.locked=locked;this.poses=this.initialPoses();
    this.layer.hidden=false;this.render();this.revealFrom(origin);this.panel.querySelector('[data-workshop=close]').focus({preventScroll:true});
  }
  sync(visible,lang,outfit,locked=false) {
    if(!this.object)return;
    if(!visible){this.cancelClosing();this.cancelTurn();this.stopOpening();this.layer.hidden=true;this.panel.querySelector('video')?.pause();return;}
    this.layer.hidden=false;
    if(this.lang!==lang){this.cancelTurn();this.lang=lang;this.render();}
    this.outfit=outfit;this.locked=locked;
    const button=this.panel.querySelector('[data-teacup-outfit]');
    if(button){
      const moveFocus=outfit&&button===document.activeElement;
      button.hidden=outfit;button.disabled=outfit||locked;
      if(moveFocus)this.panel.querySelector('[data-workshop=close]').focus({preventScroll:true});
    }
    this.queuePaint();
  }
  clear(){
    this.cancelClosing();this.cancelTurn();this.stopOpening();this.layer.hidden=true;this.stopMedia();this.panel.replaceChildren();this.object=null;this.drag=null;
    this.observer.disconnect();cancelAnimationFrame(this.frame);this.frame=0;
  }
  stopMedia(root=this.panel){
    const video=root.querySelector('video');
    if(video){video.pause();video.replaceChildren();video.removeAttribute('src');video.load();}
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
    outgoing.inert=true;
    outgoing.setAttribute('aria-hidden','true');
    Object.assign(outgoing.style,{top:body.offsetTop+'px',left:body.offsetLeft+'px',
      width:body.offsetWidth+'px',height:body.offsetHeight+'px'});
    const figure=body.querySelector('.object-figure');
    if(figure)figure.style.background=getComputedStyle(figure).background;
    body.querySelector('video')?.pause();
    const scroll=body.scrollTop;
    const focusWasInBody=body.contains(document.activeElement);
    // Retain the actual painted canvas or video frame until the incoming media is ready.
    outgoing.append(body);
    body.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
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
    const incoming=this.panel.querySelector('.collection-body');
    const current=this.items[this.index];
    const loads=[...incoming.querySelectorAll('img')].map(img=>img.decode());
    const images=this.object.kind==='book'?[asset(current.texture),asset(current.back)]:
      current.video?[asset(current.id+'-poster')]:[];
    for(const url of images){const img=new Image();img.src=url;loads.push(img.decode());}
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
      ? '<video tabindex="0" playsinline muted preload="auto" poster="'+asset(item.id+'-poster')+'" aria-label="'+item.name[t]+'"><source src="'+asset(item.id,'webm')+'" type="video/webm"><source src="'+asset(item.id,'mp4')+'" type="video/mp4"></video><button type="button" data-play-film aria-label="'+labels.playFilm[t]+'">▶</button>'
      : '<img alt="'+item.name[t]+'" src="'+asset(item.id)+'">';
    return media+'<figcaption>'+labels[item.mediaLabel||(item.video?'film':'photograph')][t]+' · '+item.name[t]+'</figcaption>';
  }
  rotate(index,x,y){
    const pose=this.poses[index];
    pose[0]+=x;pose[1]=Math.max(-1.15,Math.min(1.15,pose[1]+y));this.queuePaint();
  }
  view(item,index){
    const t=this.lang,kind=this.object.kind;
    const caption=labels[index?'back':'front'][t];
    let content='<canvas aria-hidden="true"></canvas>';
    if(kind==='book'){
      const paper='<i class="paper-edge"></i>';
      content='<div class="book-volume" aria-hidden="true"><div class="book-cover front" style="background-image:url('+asset(item.texture)+')"></div><div class="book-cover rear" style="background-image:url('+asset(item.back)+')"></div><i class="book-spine" style="background-image:url('+asset(item.back)+')"></i>'+paper+'<i class="paper-top"></i><i class="paper-bottom"></i><i class="book-ribbon"></i></div>';
    }
    const starlight=kind==='dress'?'<span class="dress-starlight" aria-hidden="true"><i></i><i></i><i></i><i></i></span>':'';
    return '<figure class="object-figure">'+starlight+'<div class="object-turntable" data-view="'+index+'" tabindex="0" role="group" aria-label="'+item.name[t]+' · '+caption+'" aria-describedby="collection-rotation">'+content+'</div>'+'</figure>';
  }
  render(){
    const {lang:t,object,items,index,panel}=this,kind=object.kind,item=items[index];
    const active=document.activeElement;
    const focus=panel.contains(active)?Array.from(active.attributes).find(a=>a.name.startsWith('data-')):null;
    const model=kind==='dress'||kind==='book';
    const category=labels[kind][t], title=kind==='machine'?journal[t]:item.name[t];
    this.stopMedia();this.observer.disconnect();
    const control=(step,arrow)=>'<button type="button" data-step="'+step+'" aria-label="'+labels[step<0?'previous':'next'][t]+'">'+arrow+'</button>';
    const nav='<div class="collection-pager">'+control(-1,'←')+'<output aria-live="polite" aria-atomic="true">'+this.counter()+'</output>'+control(1,'→')+'</div>';
    let body;
    if(model){
      const credit=kind==='book'?(item.back.startsWith('back-')?labels.photographedBack[t]:''):item.future?'':labels.model[t];
      const attribution=credit?'<small>'+credit+'</small> · ':'';
      body='<div class="collection-views">'+this.view(item,0)+'</div><div class="rotation-controls"><span id="collection-rotation">'+labels.rotate[t]+'<span class="keyboard-hint"> · '+labels.keyboard[t]+'</span></span><button type="button" data-reset aria-label="'+labels.reset[t]+'" title="'+labels.reset[t]+'">↺</button></div>'+
        '<div class="collection-note">'+(item.note?'<p>'+item.note[t]+'</p>':'')+attribution+source(item.source,labels.original[t])+'</div>';
    }else if(kind==='fabric'){
      body='<figure class="cloth-study"><img src="'+asset(item.texture)+'" alt="'+item.name[t]+'"></figure>';
    }else{
      body='<div class="journal-spread"><figure class="journal-media">'+this.mediaMarkup(item)+'</figure><article class="journal-copy">'+this.storyMarkup(item)+'</article></div>';
    }
    const outfit=item.id==='dress-teacups'?'<button type="button" data-teacup-outfit '+(this.outfit?'hidden disabled':this.locked?'disabled':'')+'>'+teacupCopy[t].wear+'</button>':'';
    const footAction=kind==='machine'?source(item.source,labels.original[t]):outfit;
    panel.dataset.collection=kind;
    panel.dataset.item=item.id;
    panel.innerHTML='<div class="collection-head"><div><span class="collection-category">'+category+'</span><h2 id="collection-heading">'+title+'</h2><span class="sr-only">'+object.label[t]+'</span></div><button type="button" data-workshop="close" aria-label="'+labels.close[t]+'" title="'+labels.close[t]+'">×</button></div><div class="collection-body">'+body+'</div><div class="collection-foot">'+footAction+nav+'</div>';
    const video=panel.querySelector('video');
    if(video&&!this.layer.hidden){
      video.muted=true;
      video.play().catch(()=>{/* The accessible play button remains available. */});
    }
    this.views=[...panel.querySelectorAll('[data-view]')];
    this.views.forEach(view=>this.observer.observe(view));
    this.queuePaint();
    if(focus)panel.querySelector('['+focus.name+'="'+CSS.escape(focus.value)+'"]')?.focus({preventScroll:true});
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
