import './style.css';
import {idle,setAnimationProbe} from './idle.js';
import {copy,sequence,pageTypography,pageTextRows,chapterIndex,readingViewCopy} from './content/book.js';
import {brandWordmarkSvg} from './content/brand-wordmark.js';
import {EdgeHint} from './workshop/edge-hint.js';
import {BookScene} from './book-scene.js';
import {Music} from './music.js';
import {pageFilmCopy,castlePrologue} from './content/page-film.js';
import {CastlePrologue} from './page-film/prologue.js';
import {AssetLoader} from './asset-loader.js';
import {loadingCopy} from './content/loading.js';
import {adventure as adventureConfig,adventureCopy} from './castle-adventure/config.js';
import {teacupCopy} from './content/teacup-dress.js';
import {workshopCopy,room as workshopRoom,objects,toPage} from './workshop/layout.js';
import {journeyCopy} from './content/journey.js';
import {ChapterIntro} from './chapter-intro.js';
import {clampReadingCenter,isPortraitBook,overviewFrame,readingFrame} from './reading-frame.js';
const TITLE_PAGE=2,CASTLE_PAGE=3,WORKSHOP_PAGE=4,JOURNEY_PAGE=5;
const app=document.querySelector('#app');
const stored=(k,d)=>{try{return localStorage.getItem(k)||d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const params = new URLSearchParams(location.search);
let lang=params.get('lang')||stored('peiry-language','zh-TW');if(!copy[lang])lang='zh-TW';
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
let quiet=motionQuery.matches;
let index=-1,targetIndex=-1,playing=false,turning=false,contents=false,run=0,navigation=0,scene,rotationDrag,pageDrag,suppressPointerClick=false;
let film,filmPromise,rig,rigPromise,adventure,chapter,workshopUI,fallbackWorkshop,fallbackPromise,rigHandoff=false,filmCompletionAnnounced=false,startupReady=false;
let journey,journeyUI,journeyPromise,fallbackJourney,fallbackJourneyPromise,chapterIntro,castleIntro='idle',lastFilmState=null,castleVerseLead=0;
let directWorkshop=location.hash==='#workshop',workshopBridge=null,castleWorkshopEntry=false,handoffIntent=0,activePrep=0;
const music=new Music(updateMusic);
const progress=document.querySelector('#loading-progress');
function setLoadingProgress(value){
 if(value===undefined)progress.removeAttribute('value');else progress.value=value;
 progress.parentElement.style.setProperty('--loading-fill',`${value===undefined?100:progress.value}%`);
}
const loader=new AssetLoader();
const rigTest=new URLSearchParams(location.search).has('rig-test');
const filmTest=rigTest||import.meta.env.DEV&&new URLSearchParams(location.search).has('film-test');
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
app.innerHTML=`<main class="stage"><canvas id="world" aria-hidden="true"></canvas><div id="book-ui"></div><div class="rotation-arrows" aria-hidden="true"><svg class="rotation-arrow left" viewBox="0 0 64 72"><defs><linearGradient id="arrow-ink" x1="0" y1="0" x2="1" y2="1"><stop class="arrow-stop-a" stop-color="#ac6e88"/><stop class="arrow-stop-b" offset=".52" stop-color="#927bae"/><stop class="arrow-stop-c" offset="1" stop-color="#688ab3"/></linearGradient></defs><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19"/><path d="m25 50 9 9-12 3"/></svg><svg class="rotation-arrow right" viewBox="0 0 64 72"><path d="M51 11C27 13 16 25 16 39c0 10 6 16 17 19"/><path d="m25 50 9 9-12 3"/></svg></div><div id="cover-copy" class="cover-heading"></div><button id="open-prompt" class="open-book" data-action="open"></button><p id="announcement" class="sr-only" aria-live="polite"></p></main>`;
const canvas=document.querySelector('#world'),ui=document.querySelector('#book-ui'),coverCopy=document.querySelector('#cover-copy'),openPrompt=document.querySelector('#open-prompt'),arrows=document.querySelector('.rotation-arrows');
const stage=canvas.parentElement,readingToggle=document.createElement('button'),readingHelp=document.createElement('p');
const castleLoading=document.createElement('div');
castleLoading.className='castle-film-loading';castleLoading.hidden=true;castleLoading.setAttribute('role','status');
castleLoading.innerHTML='<span></span><div class="loading-meter" aria-hidden="true"><span class="loading-rainbow"></span></div>';
stage.append(castleLoading);
readingToggle.className='reading-toggle';
readingToggle.dataset.action='reading-view';
readingToggle.hidden=true;
readingHelp.id='reading-help';
readingHelp.className='sr-only';
stage.append(readingToggle,readingHelp);
const prologue=new CastlePrologue(stage);
const workshopBounds=new Map(objects.map(({id,polygon})=>{
 const xs=polygon.map(point=>toPage(point)[0]/workshopRoom.size[0]);
 return [id,[Math.min(...xs),Math.max(...xs)]];
}));
let readerOverview=false,readingCenter=null,readingLayout;
const edgeHint=new EdgeHint(stage);
const textSpread=page=>page===TITLE_PAGE;
function getReadingView(portrait){
 if((stage.dataset.readingPortrait==='true')!==portrait)stage.dataset.readingPortrait=String(portrait);
 const overview=Boolean(portrait&&readerOverview);
 if((stage.dataset.readingOverview==='true')!==overview)stage.dataset.readingOverview=String(overview);
 const actor=chapter?.mode==='workshop'?chapter.actor:null;
 const workshopEntered=!scene||actor?.state==='idle'||actor?.state==='moving';
 let chapterView=null;
 if(portrait&&!playing){
  if(textSpread(index)&&(!turning||textSpread(targetIndex)))chapterView='text';
  if(index===CASTLE_PAGE&&(!turning||castleWorkshopEntry)&&(!scene||film?.complete&&!scene.completion))chapterView='castle';
  if(!turning&&index===WORKSHOP_PAGE){
   if(workshopEntered)chapterView='workshop';
   else if(castleWorkshopEntry)chapterView='castle';
  }
  if(!turning&&index===JOURNEY_PAGE)chapterView='journey';
 }
 const hidden=!startupReady||contents||!chapterView||chapterView==='castle'&&(turning||index===WORKSHOP_PAGE);
 if(readingToggle.hidden!==hidden)readingToggle.hidden=hidden;
 const roomReady=!hidden&&chapterView==='workshop'&&!overview&&stage.dataset.readingPannable==='true'
   &&(!scene||actor?.state==='idle'&&!actor.change&&!scene.framing&&!chapterIntro?.active)
   &&(workshopUI||fallbackWorkshop)?.viewer.layer.hidden;
 edgeHint.sync(roomReady,lang);
 const label=readingViewCopy[lang][readerOverview?'detail':'overview'];
 if(readingToggle.textContent!==label)readingToggle.textContent=label;
 const help=readingViewCopy[lang].pan;
 if(readingHelp.textContent!==help)readingHelp.textContent=help;
 const view={chapter:readerOverview?null:chapterView,instant:quiet||!startupReady,center:readingCenter};
 if(view.chapter==='workshop'){
  const point=actor?.getPosition()||fallbackWorkshop?.getPoint()||workshopRoom.entry;
  view.subject=toPage(point)[0]/workshopRoom.size[0];
  view.object=workshopBounds.get(actor?.target||fallbackWorkshop?.selected);
 }
 return view;
}
function positionReadingUI({width,height,x,y,scale}){
 readingLayout={width,x};
 const pannable=scale>1&&width>(scene?.width??stage.clientWidth)+1;
 if((stage.dataset.readingPannable==='true')!==pannable){
  stage.dataset.readingPannable=String(pannable);
  if(pannable)readingToggle.setAttribute('aria-describedby',readingHelp.id);
  else readingToggle.removeAttribute('aria-describedby');
 }
 ui.style.setProperty('--book-width',`${width}px`);
 ui.style.setProperty('--book-height',`${height}px`);
 ui.style.setProperty('--book-center-x',`${x}px`);
 ui.style.setProperty('--book-center-y',`${y}px`);
}
function positionFallback(){
 const w=stage.clientWidth,h=stage.clientHeight;
 const view=getReadingView(isPortraitBook(w,h));
 if(view.chapter){
  const width=Math.min(.84*w,(h-160)*1.428571,943),height=Math.min(.588*w,h-160,660);
  const frame=readingFrame(w,h,width,height,{...view,instant:true},overviewFrame);
  positionReadingUI({width:width*frame.scale,height:height*frame.scale,
   x:w/2-(frame.center-.5)*width*frame.scale,y:h/2-frame.lift,scale:frame.scale});
 }else{
  stage.dataset.readingPannable='false';
  readingToggle.removeAttribute('aria-describedby');
  for(const property of ['--book-width','--book-height','--book-center-x','--book-center-y'])ui.style.removeProperty(property);
 }
 fallbackWorkshop?.position();
 if(fallbackWorkshop)edgeHint.sync(view.chapter==='workshop'&&startupReady&&!contents&&stage.dataset.readingPannable==='true'&&fallbackWorkshop.viewer.layer.hidden,lang);
 fallbackJourney?.position();
 journeyUI?.position();
 chapterIntro?.position();
}
const castleHit=document.createElement('button');
castleHit.id='castle-enter';castleHit.hidden=true;castleHit.dataset.action='castle-enter';app.querySelector('.stage').append(castleHit);
let announcedAdventure='idle',castleHitProjection,pendingDoorEntry=false;
function syncAdventureUI(state){
 if(!scene)return;
 if(state){
  canvas.dataset.adventureState=state.state;
  canvas.dataset.adventureTime=state.time.toFixed(3);
  if(state.state===announcedAdventure)return;
  announcedAdventure=state.state;
  refreshChapter();syncNavigation();
  const message={approaching:'running',pushing:'pushing',lit:'lit'}[state.state];
  if(message)document.querySelector('#announcement').textContent=adventureCopy[lang][message];
 }
 const visible=startupReady&&index===CASTLE_PAGE&&!turning&&!contents&&!playing&&canvas.dataset.rigHandoff==='complete';
 if(visible&&!quiet&&!adventure?.approachReady)prepareGate();
 castleHit.hidden=!visible||(!quiet&&!adventure?.approachReady)||!adventure?.loaded||chapter?.mode!=='castle';castleHit.disabled=adventure?.state!=='idle';castleHit.setAttribute('aria-label',adventureCopy[lang].enter);
 if(pendingDoorEntry&&!castleHit.hidden&&!castleHit.disabled){pendingDoorEntry=false;adventure.start();}
 if(visible&&castleHitProjection!==scene.layout){castleHitProjection=scene.layout;const points=adventureConfig.hitPolygon.map(scene.pageProjection()),xs=points.map(p=>p.x),ys=points.map(p=>p.y),left=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-left,h=Math.max(...ys)-top;Object.assign(castleHit.style,{left:`${left}px`,top:`${top}px`,width:`${w}px`,height:`${h}px`,clipPath:`polygon(${points.map(p=>`${(p.x-left)/w*100}% ${(p.y-top)/h*100}%`).join(',')})`});}
}
function refreshChapter(){workshopUI?.positionGuide();if(scene&&chapter&&scene.pageFilm===chapter)scene.updatePageFilmMaps();}
function workshopVisible(){return startupReady&&!turning&&!contents&&!playing&&(index===WORKSHOP_PAGE||index===CASTLE_PAGE&&chapter?.mode==='castle');}
let announcedWorkshop=false;
function syncPageHint(){
 if(!scene)return;
 const workshopCorner=index===WORKSHOP_PAGE&&chapter?.mode==='workshop'&&!chapter.hasRemainingHints()&&workshopUI?.viewer?.layer?.hidden!==false&&chapter.actor.state!=='entering'&&chapter.actor.state!=='hidden';
 if(workshopCorner&&!journey?.loaded)prepareJourney().catch(console.warn);
 const enabled=startupReady&&!quiet&&!playing&&!turning&&!contents&&(index===TITLE_PAGE||workshopCorner);
 scene.setPageHint(enabled,workshopCorner?260:undefined);
}
function syncWorkshopUI(state){
 if(!scene)return;
 if(state){
  const previousMode=canvas.dataset.workshopState,previousActor=canvas.dataset.workshopActorState;
  canvas.dataset.workshopState=state.mode;canvas.dataset.workshopLoading=String(state.loading);canvas.dataset.workshopError=state.error||'';canvas.dataset.workshopActorState=state.actorState;canvas.dataset.workshopActorTarget=state.actorTarget||'';canvas.dataset.workshopHintsRemaining=String(state.hintsRemaining??'');
  if(state.mode==='workshop'&&!announcedWorkshop){announcedWorkshop=true;document.querySelector('#announcement').textContent=workshopCopy[lang].ready;}
  if(state.mode==='workshop'&&state.actorState==='entering'&&previousActor!=='entering')document.querySelector('#announcement').textContent=workshopCopy[lang].entering;
  if(state.mode==='workshop'&&state.actorState==='idle'&&previousActor==='entering')document.querySelector('#announcement').textContent=workshopCopy[lang].actorReady;
  const changedOutfit=state.dressed!==(canvas.dataset.workshopDressed==='true');
  if(state.mode==='workshop'&&!state.changing&&changedOutfit){
   document.querySelector('#announcement').textContent=teacupCopy[lang][state.dressed?'wearing':'uniform'];
  }
  if(!state.changing)canvas.dataset.workshopDressed=String(state.dressed);
  if(state.mode==='castle')announcedWorkshop=false;
 }
 refreshChapter();syncAdventureUI();workshopUI?.sync(workshopVisible());syncPageHint();
}
function journeyVisible(){return startupReady&&!turning&&!contents&&!playing&&index===JOURNEY_PAGE;}
function syncJourneyUI(state){
 if(state&&scene){
  canvas.dataset.journeyState=state.state;
  canvas.dataset.journeyTime=String(state.time);
  canvas.dataset.journeyOpacity=String(state.opacity);
 }
 const phase=scene?journey?.state||'idle':fallbackJourney?.state||'idle';
 journeyUI?.sync({visible:journeyVisible(),phase});
}
castleHit.addEventListener('click',()=>adventure?.start());
canvas.addEventListener('bookresize',()=>{syncAdventureUI();workshopUI?.position();journeyUI?.position();chapterIntro?.position();});
ui.style.setProperty('--printed-label-top',`${pageTypography.layout.labelY/1408*100}%`);ui.style.setProperty('--printed-heading-top',`${pageTypography.layout.headingY/1408*100}%`);ui.style.setProperty('--printed-center',`${pageTypography.layout.x/1024*100}%`);
ui.style.setProperty('--cover-image',`url("${import.meta.env.BASE_URL}assets/storybook-cover.webp")`);
canvas.addEventListener('bookresize',({detail:r})=>{positionReadingUI(r);openPrompt.style.setProperty('--book-height',`${r.height}px`);arrows.style.setProperty('--book-height',`${r.height}px`);});
function updateMusic(state){
 const button=ui.querySelector('[data-action=music]');if(button){const label=state.enabled?copy[lang].musicOff:copy[lang].musicOn;button.querySelector('.music-label').textContent=label;button.setAttribute('aria-label',label);button.setAttribute('aria-pressed',String(state.enabled));}
 if(typeof canvas!=='undefined'){canvas.dataset.musicEnabled=String(state.enabled);canvas.dataset.musicPlaying=String(state.playing);canvas.dataset.musicContext=state.context;canvas.dataset.musicThemePlaying=String(state.themePlaying);canvas.dataset.musicPencilPlaying=String(state.pencilPlaying);canvas.dataset.musicThemeTime=state.themeTime.toFixed(3);canvas.dataset.musicThemeDuration=state.themeDuration.toFixed(3);canvas.dataset.musicThemeAsset=state.themeAsset;}
}
function castleAnimating(){return index===CASTLE_PAGE&&Boolean(scene)&&!quiet&&(chapterIntro?.active||!film||!film.complete||Boolean(scene.completion)||Boolean(adventure&&adventure.state!=='idle'));}
function forwardLocked(){return index===CASTLE_PAGE&&Boolean(scene)&&!quiet&&(!film||!film.complete);}
function syncNavigation(){const locked=castleAnimating(),prev=ui.querySelector('[data-action=previous]'),next=ui.querySelector('[data-action=next]');if(prev)prev.disabled=turning||locked;if(next)next.disabled=turning||locked;canvas.dataset.nextLocked=String(forwardLocked());canvas.dataset.pageTurnLocked=String(locked);}
function advance(){
 if(forwardLocked())return;
 if(scene&&targetIndex===CASTLE_PAGE&&!chapter?.visitedOnce){
  if(index!==CASTLE_PAGE||turning)return;
  if(!adventure||adventure.state==='idle'){
   pendingDoorEntry=true;
   syncAdventureUI();
  }
  return;
 }
 go(targetIndex===JOURNEY_PAGE?-1:targetIndex+1);
}
let prioritizeRig;
let rigDemanded=false;
const rigDemand=new Promise(resolve=>{prioritizeRig=resolve;});
const rigIdle=()=>rigDemanded?new Promise(resolve=>requestAnimationFrame(resolve)):Promise.race([idle(),rigDemand]);
function prepareRig(background=false){
 if(!background){rigDemanded=true;prioritizeRig();}
 rigPromise??=Promise.all([
  import('./castle-rig/controller.js'),import('./castle-adventure/controller.js'),
  import('./workshop/chapter.js'),import('./workshop/ui.js')
 ]).then(async([{CastleRig},{CastleAdventure},{WorkshopChapter},{WorkshopUI}])=>{
  rig=new CastleRig(scene.renderer,()=>scene.dirty=true,()=>{
   canvas.dataset.rigActive=String(Boolean(rig?.active));
   canvas.dataset.rigMode=rig?.mode||'loading';
  },()=>rigDemanded?new Promise(resolve=>requestAnimationFrame(resolve)):rigIdle());
  if(rigTest){window.__peiryCastleRig=rig;window.__peiryBook=scene;}
  const names=[adventureConfig.atlas,adventureConfig.flowAtlas,adventureConfig.repairAtlas,adventureConfig.runAtlas];
  const images=await Promise.all(names.map(name=>loader.load(name)));
  await rigIdle();
  if(loader.abort.signal.aborted)throw loader.abort.signal.reason;
  adventure=new CastleAdventure(rig,syncAdventureUI,...images);
  if(rigTest)window.__peiryCastleAdventure=adventure;
  await adventure.ready;
  await rigIdle();
  if(loader.abort.signal.aborted)throw loader.abort.signal.reason;
  adventure.guide.prepareSources();
  chapter=new WorkshopChapter(adventure,loader,syncWorkshopUI,refreshChapter);
  workshopUI=new WorkshopUI(app.querySelector('.stage'),scene,chapter,()=>lang,text=>document.querySelector('#announcement').textContent=text);
  if(rigTest){window.__peiryWorkshop=chapter;window.__peiryWorkshopUI=workshopUI;}
  chapter.onTurn=turnToWorkshop;chapter.onReturn=()=>go(CASTLE_PAGE);chapter.onNextJourney=()=>go(JOURNEY_PAGE);chapter.onHintsChange=syncPageHint;
  chapter.onRetryDirect=()=>go(WORKSHOP_PAGE,{immediate:true});
  chapter.onIntro=()=>{
   if(index!==WORKSHOP_PAGE||chapter?.mode!=='intro')return;
   chapterIntro.start('workshop',{quiet,onDone:()=>{
    if(index===WORKSHOP_PAGE&&chapter?.mode==='intro'){
     chapter.beginWorkshopReveal();
     syncWorkshopUI();
    }
   }});
  };
  canvas.dataset.rigReady='true';
  return rig;
 }).catch(error=>{
  rigPromise=null;adventure?.dispose();rig?.dispose();adventure=null;rig=null;throw error;
 });
 return rigPromise;
}
async function prepareJourney(background=false){
 if(!scene)return null;
 journeyPromise??=Promise.all([
  prepareRig(background),
  import('./journey/chapter.js'),
  import('./journey/ui.js'),
 ]).then(async([,{JourneyChapter},{JourneyUI}])=>{
  journey=new JourneyChapter(
   scene.renderer,
   loader,
   ()=>adventure?.guide||null,
   ()=>chapter?.workshop?.dressAtlas?.image||null,
   syncJourneyUI,
   ()=>scene?.updatePageFilmMaps()
  );
  journeyUI=new JourneyUI(stage,scene,()=>lang,text=>document.querySelector('#announcement').textContent=text);
  if(rigTest){window.__peiryJourney=journey;window.__peiryJourneyUI=journeyUI;}
  scene.attachJourney(journey);
  await journey.prepare();
  scene.updatePageFilmMaps();
  return journey;
 }).catch(error=>{
  journeyPromise=null;throw error;
 });
 return journeyPromise;
}
async function prepareCastleArt(background=false){
 await prepareRig(background);
 await rig.ready;
 adventure.material.uniforms.doorMasks.value=rig.masks;
 prepareGate();
}
function prepareGate(){
 const a=adventure;
 const canWarm=()=>!a.disposed&&a.state==='idle'&&!a.renderer.getContext().isContextLost()&&chapter?.mode==='castle'&&chapter.actor.state==='hidden';
 if(!a?.loaded||a.approachReady||a.approachPreparation||!canWarm())return;
 a.prepareApproach(canWarm).then(ready=>{if(ready)syncAdventureUI();}).catch(error=>{
  console.warn('Castle preload unavailable.',error.message);
  if(!a.disposed){a.approachReady=true;syncAdventureUI();}
 });
}
let returnArt,returnWarmed=false;
function prepareReturn(){
 if(rig.nativeSource)return Promise.resolve();
 returnArt??=Promise.all([film.ready,prepareCastleArt()]).then(()=>rig.capture(film.texture))
  .finally(()=>{returnArt=null;});
 return returnArt;
}
async function handoffRig(){
 if(rigHandoff)return;rigHandoff=true;const intent=++handoffIntent;
 try{await Promise.all([prepareCastleArt(),film.ready]);if(intent!==handoffIntent||rig.disposed||film.disposed)return;film.tick();await rig.capture(film.texture);if(intent!==handoffIntent)return;
 // Let the existing completion glints finish before the local-only loop starts.
 const canAttach=await new Promise(resolve=>{const settled=()=>{if(intent!==handoffIntent||rig.disposed||film.disposed){resolve(false);return;}if(index===CASTLE_PAGE&&!turning&&!contents&&!playing&&scene.bindingMotion==='open'&&!scene.animation&&(!scene.completion||quiet)){resolve(true);return;}requestAnimationFrame(settled);};requestAnimationFrame(settled);});if(!canAttach)return;
 // Finish the already scheduled uploads before putting the flag loop on screen.
 if(!quiet)await adventure.approachPreparation?.catch(()=>false);
 if(intent!==handoffIntent||rig.disposed||film.disposed)return;scene.attachPageFilm(chapter);rig.resume();chapter.setActive(startupReady&&index===CASTLE_PAGE&&!turning&&!contents&&!playing,quiet);canvas.dataset.rigHandoff='complete';syncAdventureUI();
 }catch(error){rigHandoff=false;console.warn('Local castle animation unavailable; keeping completed artwork.',error.message);}
}
const castleLoadingDelay=2000;
let castleLoadingTimer=null,castleLoadingElapsed=false;
function syncCastleLoading(){
 const waiting=scene&&startupReady&&index===CASTLE_PAGE&&castleIntro==='done'&&!turning&&!contents&&!playing&&!quiet&&!film?.complete&&!film?.frames;
 if(!waiting){
  clearTimeout(castleLoadingTimer);
  castleLoadingTimer=null;
  castleLoadingElapsed=false;
 }else if(!castleLoadingElapsed&&castleLoadingTimer===null){
  castleLoadingTimer=setTimeout(()=>{
   castleLoadingTimer=null;
   castleLoadingElapsed=true;
   syncCastleLoading();
  },castleLoadingDelay);
 }
 const hidden=!castleLoadingElapsed;
 if(castleLoading.hidden!==hidden)castleLoading.hidden=hidden;
 if(hidden)return;
 if(castleLoading.lang!==lang){castleLoading.lang=lang;castleLoading.firstElementChild.textContent=pageFilmCopy[lang].preparing;}
 const point=scene.pageProjection()([480,336]),margin=Math.min(125,stage.clientWidth/2);
 castleLoading.style.left=`${Math.max(margin,Math.min(stage.clientWidth-margin,point.x))}px`;
 castleLoading.style.top=`${point.y}px`;
}
canvas.addEventListener('bookresize',()=>{if(!castleLoading.hidden)syncCastleLoading();});
function filmState(state){
 lastFilmState=state;
 if(state.state==='finished'||state.state==='fallback'||state.frames>0)castleVerseLead=0;
 prologue.sync(state,lang,scene&&index===CASTLE_PAGE&&!quiet&&!turning&&!contents&&!playing,scene,castleVerseLead);
 // Navigation can overtake idle preparation.
 if(state.active&&(state.state==='playing'||(quiet&&state.state==='finished'))){
  loader.startStage('castlePlaying');
  // Leave the decoder the frame budget. Handoff also starts the rig if needed.
 }
 if(scene&&index===CASTLE_PAGE&&!directWorkshop&&state.active&&(state.state==='fallback'||state.state==='finished'&&(film?.finishedNaturally||(quiet&&film?.complete))))handoffRig();
 canvas.dataset.filmState=state.state;canvas.dataset.filmTime=state.time.toFixed(4);canvas.dataset.filmActive=String(state.active);canvas.dataset.filmFrames=String(state.frames);canvas.dataset.filmSource=state.source;canvas.dataset.filmGeneration=String(state.generation);canvas.dataset.filmRecoveries=String(state.recoveries);canvas.dataset.filmPresentedTime=state.presentedTime.toFixed(4);
 syncNavigation();syncCastleLoading();
 if(state.state==='finished'&&state.active&&film?.finishedNaturally&&!filmCompletionAnnounced){filmCompletionAnnounced=true;announce();}
 if(state.state==='finished'&&state.active&&film?.finishedNaturally&&!quiet)scene?.startCompletionSparkle();
}
async function syncFilm(){
 const active=()=>startupReady&&[CASTLE_PAGE,WORKSHOP_PAGE].includes(index)&&!turning&&!contents&&!playing;
 const onCastle=active()&&index===CASTLE_PAGE&&!directWorkshop;
 const castleDrawingScreen=Boolean(scene&&index===CASTLE_PAGE&&!quiet&&!turning&&!contents&&!playing);
 if(onCastle){
  if(!scene||quiet||film?.complete||rigHandoff){castleIntro='done';castleVerseLead=0;}
  else if(castleIntro==='idle'){
   castleIntro='showing';castleVerseLead=0;
   chapterIntro.start('castle',{
    quiet,
    onProgress:(_elapsed,verseLead)=>{
     castleVerseLead=verseLead;
     prologue.sync(lastFilmState,lang,Boolean(scene&&index===CASTLE_PAGE&&!quiet&&!turning&&!contents&&!playing),scene,castleVerseLead);
    },
    onDone:()=>{
     if(castleIntro!=='showing')return;
     castleIntro='done';castleVerseLead=1;
     prologue.sync(lastFilmState,lang,Boolean(scene&&index===CASTLE_PAGE&&!quiet&&!turning&&!contents&&!playing),scene,1);
     syncFilm();
    },
   });
  }
 }else if(castleIntro==='showing'&&index!==CASTLE_PAGE){
  chapterIntro.cancel();
  castleIntro='idle';castleVerseLead=0;prologue.resetLead();
 }
 if(!castleDrawingScreen)prologue.sync(lastFilmState,lang,false,scene,0);
 chapterIntro.setPaused(contents);
 const castleActive=()=>active()&&index===CASTLE_PAGE&&!directWorkshop&&castleIntro==='done';
 const keepComplete=Boolean(film?.complete||directWorkshop||index===WORKSHOP_PAGE);
 film?.setActive(castleActive(),quiet,{retainComplete:keepComplete});
 if(rigHandoff&&film&&!film.complete&&!workshopBridge&&!directWorkshop){chapter?.cancel();rigHandoff=false;delete canvas.dataset.rigHandoff;scene.attachPageFilm(film);}
 const returning=startupReady&&turning&&index===WORKSHOP_PAGE&&targetIndex===CASTLE_PAGE&&chapter?.mode==='returning'&&!contents&&!playing;
 chapter?.setActive(Boolean(rigHandoff&&canvas.dataset.rigHandoff==='complete'&&(active()||returning)),quiet);
 if(active()&&index===WORKSHOP_PAGE&&chapter?.mode==='prepared'&&chapter.workshop.loaded){
  if(chapter.visitedOnce)chapter.resumeVisited();
  else if(quiet)chapter.enter();
  else chapter.startIntro();
 }
 if(active()&&index===WORKSHOP_PAGE&&chapter?.workshop.loaded&&!chapterIntro?.active&&chapter.actor.state==='idle'&&!chapter.actor.change){
  if(!returnWarmed&&rig&&!rig.nativeSource){
   returnWarmed=true;
   idle().then(()=>{if(!loader.abort.signal.aborted&&index===WORKSHOP_PAGE&&!rig.nativeSource)return prepareReturn();}).catch(error=>{returnWarmed=false;console.warn(error);});
  }
  if(!journey?.loaded)idle().then(()=>{if(!loader.abort.signal.aborted&&!journey?.loaded)return prepareJourney(true);}).catch(console.warn);
 }
 syncAdventureUI();workshopUI?.sync(workshopVisible());
 const jVisible=journeyVisible();
 journey?.setActive(jVisible,quiet);
 if(jVisible&&journey?.loaded&&journey.state==='idle')journey.start(quiet);
 syncJourneyUI();
 if(!scene||film)return;
 filmPromise??=import('./page-film/controller.js').then(({PageFilm})=>{film=new PageFilm(scene.renderer,()=>scene.dirty=true,filmState);scene.attachPageFilm(film);music.bind(film.video);if(filmTest){window.__peiryPageFilm=film;window.__peiryBook=scene;}film.setActive(castleActive(),quiet,{retainComplete:keepComplete});return film;});
 await filmPromise;
}
canvas.addEventListener('webglcontextlost',()=>{film?.setActive(false);chapter?.setActive(false,quiet);chapter?.releaseGPU();journey?.setActive(false,quiet);journey?.releaseGPU();});
canvas.addEventListener('webglcontextrestored',()=>{film?.restore();rig?.restore();adventure?.restore();chapter?.restore();journey?.restore();scene?.filmCompositor?.invalidate();if(scene){scene.renderer.shadowMap.needsUpdate=true;scene.dirty=true;}syncFilm();});
window.addEventListener('pagehide',ev=>{if(ev.persisted){film?.setActive(false);chapter?.setActive(false,quiet);journey?.setActive(false,quiet);chapterIntro?.setPaused(true);}else{film?.dispose();chapter?.dispose();workshopUI?.dispose();journey?.dispose();journeyUI?.dispose();chapterIntro?.dispose();fallbackWorkshop?.dispose();fallbackJourney?.dispose();adventure?.dispose();rig?.dispose();music.dispose();loader.dispose();scene?.filmCompositor?.dispose();if(scene)cancelAnimationFrame(scene.frame);}});
window.addEventListener('pageshow',ev=>{if(ev.persisted)syncFilm();});
function render(){
 const t=copy[lang],page=t.chapters[index],printed=page?pageTextRows(page):null;
 document.documentElement.lang=lang;document.documentElement.dataset.quiet=quiet;document.documentElement.dataset.open=String(index>=0);
 document.documentElement.dataset.coverVisible=String(index<0&&!turning);
 openPrompt.innerHTML=`<span class="open-main"><span class="open-spark" aria-hidden="true">✦</span>${t.open}<span class="open-spark" aria-hidden="true">✦</span></span><span class="open-help">${t.openHelp}</span>`;openPrompt.disabled=!startupReady||index>=0||turning||contents;openPrompt.setAttribute('aria-hidden',String(openPrompt.disabled));
 syncFilm();
 if(chapterIntro.active)chapterIntro.render();
 if(scene&&startupReady&&[TITLE_PAGE,CASTLE_PAGE].includes(targetIndex))prepareCastleMedia();
 if(startupReady&&[CASTLE_PAGE,WORKSHOP_PAGE].includes(index)&&!scene)loader.startStage('castlePlaying');
 if(quiet)scene?.stopCompletionSparkle();
 syncPageHint();
 coverCopy.setAttribute('aria-hidden',String(index>=0||turning||contents));coverCopy.inert=contents;
 if(coverCopy.lang!==lang){coverCopy.lang=lang;coverCopy.innerHTML=`<span class="eyebrow"><span aria-hidden="true">✦</span> ${t.coverEyebrow} <span aria-hidden="true">✦</span></span><h1>${t.coverHeading}</h1><p class="cover-motto">${t.coverMotto}</p>`;}
 document.title=t.title;for(const sel of ['meta[name="description"]','meta[property="og:description"]'])document.querySelector(sel)?.setAttribute('content',t.description);document.querySelector('meta[property="og:title"]')?.setAttribute('content',t.title);
 ui.dataset.playing=String(playing);ui.dataset.page=page?.id||'cover';ui.classList.toggle('turning',turning);
 const storyChapters=t.chapters.filter(p=>p.id!=='endpapers'&&p.id!=='first-leaf');
 const bindingChapters=t.chapters.filter(p=>p.id==='endpapers'||p.id==='first-leaf');
 ui.innerHTML=`<header><a href="#cover" class="wordmark" aria-label="Peiry Tale"><span class="wordmark-medallion"><img src="${import.meta.env.BASE_URL}assets/brand-logo.webp" alt="" width="48" height="48"></span><span class="wordmark-name">${brandWordmarkSvg('wordmark-svg')}<span class="sr-only">Peiry Tale</span></span></a><nav aria-label="${t.contents}"><button class="nav-charm" data-action="contents" aria-expanded="${contents}"><svg class="nav-icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.8C5.2 4 7.8 4.2 10 5.8c2.2-1.6 4.8-1.8 7-1v10.2c-2.2-.8-4.8-.6-7 1-2.2-1.6-4.8-1.8-7-1z"/><path d="M10 5.8v10.2"/></svg><span>${t.contents}</span></button><button class="nav-charm" data-action="language"><span>${t.language}</span></button><button class="nav-charm" data-action="music" aria-label="${music.enabled?t.musicOff:t.musicOn}" aria-pressed="${music.enabled}"><svg class="music-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5 5 9H2v6h3l5 4Z"/><path class="music-waves" d="M14 8q4 4 0 8M17 5q7 7 0 14"/><path class="music-muted" d="m14 9 6 6m0-6-6 6"/></svg><span class="music-label">${music.enabled?t.musicOff:t.musicOn}</span></button></nav></header>
 ${index<0?`<section class="cover-ui" aria-label="Peiry Tale"><div class="fallback-cover" aria-hidden="true"></div></section><div class="book-rotation" tabindex="0" role="group" aria-label="${t.rotateBook}" aria-describedby="rotation-help"></div><span id="rotation-help" class="sr-only">${t.rotateHelp}</span>`:
 `<section class="spread" aria-label="${page.label}" aria-busy="${turning}" data-left="${page.left}" data-right="${page.right}">${page.id==='castle'?`<p class="sr-only">${pageFilmCopy[lang].description} ${castlePrologue[lang].lines.join(' ')}</p>${!scene?`<img class="page-film-fallback" src="${import.meta.env.BASE_URL}assets/castle-page-fallback.webp" alt="" aria-hidden="true">`:""}`:''}<div class="fallback-leaf left-leaf ${page.left}" aria-hidden="true"></div><div class="right-leaf ${page.right}"><div class="page-copy" ${page.heading?'':'hidden'}><p class="printed-label eyebrow ${page.id==='title-page'?'printed-wordmark':''}">${page.id==='title-page'?`${brandWordmarkSvg('printed-wordmark-svg')}<span class="sr-only">${e(printed.label)}</span>`:e(printed.label)}</p><h1 id="page-title" class="printed-heading ${page.id==='title-page'?'page-subtitle':''}" tabindex="-1">${printed.lines.map(line=>`<span class="printed-line">${e(line)}</span>`).join(' ')}</h1></div></div></section>
 <div class="page-turn-zones"><button class="page-hit left-hit" data-action="previous" aria-label="${index===0?t.cover:t.previous}" ${turning?'disabled':''}></button><button class="page-hit right-hit" data-action="next" aria-label="${index===JOURNEY_PAGE?t.cover:t.next}" ${turning?'disabled':''}></button></div>
 `}
 ${contents?`<div class="contents-backdrop" aria-hidden="true"></div><section class="contents" role="dialog" aria-modal="true" aria-labelledby="contents-title"><div class="contents-ribbon" aria-hidden="true"><span>✦</span> ${t.contentsChapters} <span>✦</span></div><h2 id="contents-title">${t.contents}</h2><div class="contents-chapters"><a href="#cover" ${index<0?'aria-current="page"':''}><span class="chapter-gem" aria-hidden="true">♡</span><span>${t.cover}</span></a>${storyChapters.map((p,i)=>`<a href="#${p.id}" ${page?.id===p.id?'aria-current="page"':''}><span class="chapter-gem" aria-hidden="true">${['✦','1','2','3'][i]||'✦'}</span><span>${p.label}</span></a>`).join('')}</div><div class="contents-endpapers"><span class="endpapers-label">${t.bindingLeaves}</span><div class="endpapers-links">${bindingChapters.map(p=>`<a href="#${p.id}" ${page?.id===p.id?'aria-current="page"':''}>${p.label}</a>`).join('')}</div></div><button class="contents-close" data-action="dismiss">${t.close} ×</button></section>`:''}`;
 syncNavigation();syncCastleLoading();updateMusic(music.state);
 if(contents){const modal=ui.querySelector('.contents');for(const child of ui.children)if(child!==modal&&!child.classList.contains('contents-backdrop'))child.inert=true;}
 if(scene)getReadingView(isPortraitBook(stage.clientWidth,stage.clientHeight));
 else{
  positionFallback();
  fallbackPromise??=import('./workshop/fallback.js').then(({WorkshopFallback})=>fallbackWorkshop=new WorkshopFallback(stage,mode=>go(mode==='journey'?JOURNEY_PAGE:mode==='workshop'?WORKSHOP_PAGE:CASTLE_PAGE,{immediate:true}),moved=>{if(moved)edgeHint.moved();readingCenter=null;positionFallback();}));
  fallbackPromise.then(f=>{f.sync({visible:startupReady&&[CASTLE_PAGE,WORKSHOP_PAGE].includes(index)&&!turning&&!contents,lang,reset:index!==WORKSHOP_PAGE,direct:index===WORKSHOP_PAGE});positionFallback();});
  if(index===JOURNEY_PAGE||fallbackJourney){
   fallbackJourneyPromise??=Promise.all([import('./journey/fallback.js'),import('./journey/ui.js')]).then(([{JourneyFallback},{JourneyUI}])=>{
    journeyUI??=new JourneyUI(stage,null,()=>lang,text=>document.querySelector('#announcement').textContent=text);
    fallbackJourney=new JourneyFallback(stage,()=>syncJourneyUI());
    return fallbackJourney;
   });
   fallbackJourneyPromise.then(f=>{f.sync({visible:journeyVisible(),lang,quiet});syncJourneyUI();positionFallback();});
  }
 }
}
window.addEventListener('resize',()=>{if(!scene)positionFallback();});
function announce(){document.querySelector('#announcement').textContent=index<0?copy[lang].cover:index===WORKSHOP_PAGE?workshopCopy[lang].title:index===JOURNEY_PAGE?copy[lang].chapters[JOURNEY_PAGE].label:index===CASTLE_PAGE&&filmCompletionAnnounced?pageFilmCopy[lang].finished:copy[lang].chapters[index].label;}
function address(){
 const query = new URLSearchParams({lang});
 if (rigTest) query.set('rig-test', '1');
 else if (filmTest) query.set('film-test', '1');
 history.replaceState(null, '', `?${query}#${index<0?'cover':copy[lang].chapters[index].id}`);
}
async function stop(){run++;playing=false;scene?.setPaused(false);if(scene?.animation||!startupReady)await scene?.finishMotion();index=targetIndex;turning=false;}
async function move(next,{immediate=false,duration=sequence.leafTurn,ticket=null}={}){
 const page=copy[lang].chapters[next];readingCenter=null;targetIndex=next;turning=true;render();
 if(next<0)await scene?.close(quiet||immediate);
 else if(index<0){scene?.setSpread(page,next,lang);await scene?.open(quiet||immediate,sequence.opening);}
 else await scene?.turn(page,next,lang,{duration,quiet:quiet||immediate});
 if(ticket!==null&&ticket!==navigation)return false;index=next;turning=false;render();address();announce();return true;
}
let workshopPreviewPromise;
function prepareWorkshopPreview(){
 if(!scene||scene.workshopPreview||chapter?.workshop?.loaded)return;
 workshopPreviewPromise??=loader.load(workshopRoom.assets[0])
  .then(blob=>!loader.abort.signal.aborted&&!chapter?.workshop?.loaded?scene.attachWorkshopPreview(blob):null)
  .catch(()=>{workshopPreviewPromise=null;});
}
async function prepareWorkshopTarget(ticket,{waitDirections=true,deferHints=false}={}){
 if(!scene)return;
 scene.warmFilmCompositor();
 prepareWorkshopPreview();
 // Start fetching workshop room images immediately in parallel with CastleRig.
 for(const name of workshopRoom.assets)loader.load(name).catch(()=>{});
 await Promise.all([syncFilm(),prepareRig()]);if(ticket!==navigation)return;
 if(!film.finishedNaturally&&!film.complete)film.showFinal('fallback');
 if(!chapter.workshop.loaded){
  chapter.directRequested=true;chapter.emit();await chapter.prepare(false,{waitDirections,deferHints});if(ticket!==navigation)return;
 }
 if(!chapter.workshop.loaded)throw Error(chapter.error||'Workshop unavailable');
 handoffIntent++;chapter.adventure.cancel();scene.attachPageFilm(chapter);rigHandoff=true;canvas.dataset.rigHandoff='complete';
 // Already-read workshop keeps its final state without resetting actor or re-running intro.
 if(chapter.visitedOnce)chapter.resumeVisited();
 else chapter.prepareDirectView();
}
async function go(next,{immediate=false,duration=sequence.leafTurn,fromDoor=false}={}){
 if(next<-1||next>=copy[lang].chapters.length)return null;
 pendingDoorEntry=false;
 castleWorkshopEntry=fromDoor;
 const ticket=++navigation;if(!fromDoor)workshopBridge=null;directWorkshop=next===WORKSHOP_PAGE;
 const parallelOpen=Boolean(scene&&!quiet&&!immediate&&next!==index);
 const needsReturnBeforeMove=Boolean(next===CASTLE_PAGE&&scene&&rigHandoff&&chapter&&!rig.nativeSource);
 const deferMenuRender=Boolean(contents&&parallelOpen&&!scene?.animation&&!needsReturnBeforeMove);
 if(contents){contents=false;scene?.setPaused(false);if(!deferMenuRender)render();}
 if(next!==index){
  chapterIntro.cancel();
  if(index===CASTLE_PAGE&&castleIntro==='showing'){castleIntro='idle';castleVerseLead=0;prologue.resetLead();}
 }
 await stop();if(ticket!==navigation)return null;
 if(needsReturnBeforeMove){
  await prepareReturn();
  if(ticket!==navigation)return null;
 }
 if(index===WORKSHOP_PAGE&&next===CASTLE_PAGE)chapter?.beginReturn();
 else if(index===WORKSHOP_PAGE&&next!==WORKSHOP_PAGE){
  if(chapter?.visitedOnce)chapter.pauseVisited();
  else{chapter?.adventure.cancel();refreshChapter();}
 }
 let workshopPrep=null,journeyPrep=null;
 const runWorkshopPrep=()=>{
  if(parallelOpen)activePrep++;
  return prepareWorkshopTarget(ticket,{waitDirections:!parallelOpen||!startupReady,deferHints:parallelOpen&&startupReady}).catch(error=>{
   if(chapter){chapter.error=error.message;chapter.directRequested=true;chapter.emit();}
  }).finally(()=>{if(parallelOpen)activePrep=Math.max(0,activePrep-1);});
 };
 const runJourneyPrep=()=>{
  if(parallelOpen)activePrep++;
  return prepareJourney().catch(error=>{console.warn('Journey spread unavailable.',error.message);}).finally(()=>{if(parallelOpen)activePrep=Math.max(0,activePrep-1);});
 };
 if(next===WORKSHOP_PAGE&&!fromDoor&&!parallelOpen){
  await runWorkshopPrep();if(ticket!==navigation)return null;
 }
 if(next===JOURNEY_PAGE&&scene&&!parallelOpen){
  await runJourneyPrep();if(ticket!==navigation)return null;
 }
 if(index===JOURNEY_PAGE&&next!==JOURNEY_PAGE){if(!journey?.visitedOnce)journey?.reset();syncJourneyUI();}
 const moveTask=next!==index?move(next,{immediate,duration,ticket}):(render(),Promise.resolve(true));
 if(next===WORKSHOP_PAGE&&!fromDoor&&parallelOpen)workshopPrep=runWorkshopPrep();
 if(next===JOURNEY_PAGE&&scene&&parallelOpen)journeyPrep=runJourneyPrep();
 await moveTask;
 if(ticket!==navigation)return null;
 if(workshopPrep){await workshopPrep;if(ticket!==navigation)return null;}
 if(journeyPrep){await journeyPrep;if(ticket!==navigation)return null;}
 if(next===WORKSHOP_PAGE&&!fromDoor&&chapter?.workshop.loaded){
  chapter.setActive(startupReady&&!turning&&!contents,quiet);
  if(chapter.visitedOnce)chapter.resumeVisited();
  else if(quiet)chapter.enter();
  else if(startupReady&&chapter.mode==='prepared')chapter.startIntro();
 }
 if(next===JOURNEY_PAGE&&scene&&journey?.loaded){
  const jVisible=journeyVisible();
  journey.setActive(jVisible,quiet);
  if(jVisible&&(journey.state==='idle'||journey.visitedOnce))journey.start(quiet);
  syncFilm();
 }
 if(next!==WORKSHOP_PAGE){
  if(next===CASTLE_PAGE)chapter?.back();
  else if(chapter?.visitedOnce)chapter.pauseVisited();
  else chapter?.cancel();
  render();
 }
 address();document.querySelector('#page-title')?.focus({preventScroll:true});return ticket;
}
async function turnToWorkshop(){
 if(workshopBridge||index!==CASTLE_PAGE||chapter?.mode!=='turning')return;
 const bridge={chapter};workshopBridge=bridge;
 const ticket=await go(WORKSHOP_PAGE,{fromDoor:true,duration:workshopRoom.transition.turn*1000});
 if(!ticket||ticket!==navigation||workshopBridge!==bridge||index!==WORKSHOP_PAGE||turning||chapter!==bridge.chapter)return;
 workshopBridge=null;chapter.reveal();chapter.setActive(startupReady&&!contents&&!turning,quiet);syncWorkshopUI();
}
async function goToHash(hash,{immediate=false}={}){await go(chapterIndex(lang,hash),{immediate});}
async function hold(ms,id){
 if(id!==run)return false;
 if(scene)await scene.animate(ms,()=>{},{linear:true,paint:false});
 else await new Promise(resolve=>setTimeout(resolve,ms));
 return id===run;
}
async function intro(){
 const ticket=++navigation;turning=true;render();await stop();if(ticket!==navigation)return;contents=false;
 if(index>=0)await move(-1,{immediate:true});
 if(quiet||!scene){await move(2,{immediate:true});return;}
 const id=++run;playing=true;
 await move(0);if(id!==run)return;
 const firstPause=hold(sequence.firstPause,id);
 const title=copy[lang].chapters[2];
 // Prepare the title and its curl while the open endpapers are resting.
 scene.renderer.initTexture(scene.texture(title.right,title,lang));
 scene.preparePageCurl();
 if(!await firstPause)return;
 await move(1);if(id!==run)return;
 if(!await hold(sequence.mixedPause,id))return;
 turning=true;targetIndex=2;render();await scene.riffle(copy[lang].chapters[2],2,lang,sequence.riffling);if(id!==run)return;
 index=2;turning=false;render();address();announce();
 playing=false;render();
}
app.addEventListener('click',async ev=>{
 if(!startupReady)return;
 if(ev.target.classList.contains('contents-backdrop')){contents=false;scene?.setPaused(false);render();ui.querySelector('[data-action=contents]')?.focus();return;}
 const anchor=ev.target.closest('a[href^="#"]');if(anchor){ev.preventDefault();await goToHash(anchor.hash);return;}
 const b=ev.target.closest('button');if(!b)return;const action=b.dataset.action;
 if(b.classList.contains('page-hit')&&(turning||castleAnimating()))return;
 if(action==='open'){intro();return;}
 if(action==='reading-view'){
  if(!readerOverview){
   // Reopen the same view of the selected garment after looking at the spread.
   if(index===WORKSHOP_PAGE&&scene&&chapter?.actor.state==='idle')readingCenter=scene.readingFrame.center;
   else if(index!==WORKSHOP_PAGE)readingCenter=null;
  }
  readerOverview=!readerOverview;
  if(scene)getReadingView(isPortraitBook(stage.clientWidth,stage.clientHeight));else positionFallback();
  return;
 }
 if(action==='next'){advance();return;}
 if(action==='previous'){await go(targetIndex-1);return;}
 if(action==='language'){
  await stop();lang=lang==='en'?'zh-TW':'en';save('peiry-language',lang);if(index>=0)scene?.setSpread(copy[lang].chapters[index],index,lang);render();address();announce();ui.querySelector('[data-action=language]')?.focus();return;
 }
 if(action==='music'){music.setEnabled(!music.enabled,{retry:true});return;}
 if(action==='contents'){
  contents=!contents;scene?.setPaused(contents&&playing);render();
  if(contents&&scene&&!chapter?.workshop?.loaded){
   scene.warmFilmCompositor();
   prepareWorkshopPreview();
   for(const name of workshopRoom.assets)loader.load(name).catch(()=>{});
   prepareRig(true).then(()=>chapter?.prepare(true,{deferHints:!quiet})).catch(()=>{});
  }
  ui.querySelector('.contents a')?.focus();return;
 }
 if(action==='dismiss'){contents=false;scene?.setPaused(false);render();ui.querySelector('[data-action=contents]')?.focus();}
});
window.addEventListener('keydown',ev=>{
 if(!startupReady)return;
 if(contents){
  if(ev.key==='Escape'){contents=false;scene?.setPaused(false);render();ui.querySelector('[data-action=contents]')?.focus();return;}
  if(ev.key==='Tab'){const nodes=[...ui.querySelectorAll('.contents a,.contents button')],first=nodes[0],last=nodes.at(-1);if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus();}else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus();}}
  return;
 }
 if(ev.target.closest?.('select,input,textarea,[contenteditable="true"]'))return;
 if(index<0&&!turning&&ev.target.closest?.('.book-rotation')){
  const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[ev.key];if(d){ev.preventDefault();scene?.rotateInspection(...d);return;}
  if(ev.key==='Home'){ev.preventDefault();scene?.resetInspection();return;}
  if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();intro();return;}
 }
 if(ev.key==='ArrowRight'){ev.preventDefault();advance();}
 if(ev.key==='ArrowLeft'&&targetIndex>=0){ev.preventDefault();go(targetIndex-1);}
});
const panSurface='.page-hit, #castle-enter, .workshop-hit-plane, .workshop-fallback-art';
const closeUp=()=>!readerOverview&&stage.dataset.readingPannable==='true';
const resetReadingCenter=event=>{if(!event.defaultPrevented){edgeHint.moved();readingCenter=null;}};
stage.addEventListener('workshop:interact',resetReadingCenter);
stage.addEventListener('workshop:walk',resetReadingCenter);
stage.addEventListener('pointerdown',ev=>{
 if(!ev.isPrimary||ev.button!==0||pageDrag||rotationDrag)return;
 suppressPointerClick=false;
 if(!startupReady||turning||contents)return;
 if(index<0&&ev.target.closest('.book-rotation')){rotationDrag={id:ev.pointerId,x:ev.clientX,y:ev.clientY};ui.setPointerCapture(ev.pointerId);ev.preventDefault();return;}
 const leaf=ev.target.closest('.page-hit');
 if(closeUp()&&ev.target.closest(panSurface)){
  pageDrag={id:ev.pointerId,x:ev.clientX,y:ev.clientY,pan:true};
 }else if(leaf){
  pageDrag={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
  leaf.setPointerCapture(ev.pointerId);
 }
});
ui.addEventListener('pointermove',ev=>{if(rotationDrag?.id!==ev.pointerId)return;scene?.rotateInspection(ev.clientX-rotationDrag.x,ev.clientY-rotationDrag.y);rotationDrag.x=ev.clientX;rotationDrag.y=ev.clientY;ev.preventDefault();});
window.addEventListener('pointermove',ev=>{
 const drag=pageDrag;
 if(!drag?.pan||drag.id!==ev.pointerId||turning||contents||!closeUp()||scene?.readingZoom)return;
 const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
 if(!drag.active){
  if(Math.abs(dy)>12&&Math.abs(dy)>=Math.abs(dx)){drag.vertical=true;return;}
  if(drag.vertical||Math.abs(dx)<10||Math.abs(dx)<=Math.abs(dy)*1.35)return;
  drag.active=true;
  suppressPointerClick=true;
  stage.dataset.readingDragging='true';
  stage.setPointerCapture(ev.pointerId);
 }
 const {width,x}=readingLayout,visible=(scene?.width??stage.clientWidth)/width;
 const center=clampReadingCenter(readingCenter??(.5+visible/2-x/width),visible);
 readingCenter=clampReadingCenter(center-dx/width,visible);
 if(readingCenter!==center)edgeHint.moved();
 drag.x=ev.clientX;
 if(!scene)positionFallback();
 ev.preventDefault();
});
window.addEventListener('pointerup',ev=>{
 if(rotationDrag?.id===ev.pointerId){rotationDrag=null;return;}
 if(pageDrag?.id!==ev.pointerId)return;const drag=pageDrag,dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;pageDrag=null;
 if(drag.pan){
  delete stage.dataset.readingDragging;
  suppressPointerClick=drag.active||Math.hypot(dx,dy)>12;
  return;
 }
 const moved=Math.hypot(dx,dy)>12;suppressPointerClick=moved;
 if(!castleAnimating()&&moved&&Math.abs(dx)>Math.max(35,Math.min(65,innerWidth*.09))&&Math.abs(dx)>Math.abs(dy)*1.35){if(dx<0)advance();else go(targetIndex-1);}
});
window.addEventListener('pointercancel',ev=>{
 if(rotationDrag?.id===ev.pointerId)rotationDrag=null;
 if(pageDrag?.id===ev.pointerId){pageDrag=null;delete stage.dataset.readingDragging;}
});
window.addEventListener('blur',()=>{rotationDrag=null;pageDrag=null;delete stage.dataset.readingDragging;});
stage.addEventListener('click',ev=>{
 if(suppressPointerClick&&ev.detail!==0){ev.preventDefault();ev.stopImmediatePropagation();}
},true);
window.addEventListener('hashchange',()=>{if(startupReady)goToHash(location.hash,{immediate:quiet});});
motionQuery.addEventListener('change',async ev=>{quiet=ev.matches;if(quiet&&chapterIntro?.active)chapterIntro.finish();if(quiet&&playing)await go(TITLE_PAGE,{immediate:true});else render();});
const loading=document.querySelector('#loading-screen'),retry=document.querySelector('#loading-retry'),loadingText=loadingCopy[lang];
document.querySelector('#loading-title').textContent=loadingText.title;document.querySelector('#loading-detail').textContent=loadingText.detail;retry.textContent=loadingText.retry;ui.inert=true;coverCopy.inert=true;
let drawing,castleArtwork;
function prepareCastleMedia(){
 syncFilm().then(()=>{
  if(!castleArtwork){
   film.initialReady.then(()=>scene.updatePageFilmMaps()).catch(()=>{});
   castleArtwork=film.ready.catch(error=>{
    console.warn('Castle artwork unavailable.',error.message);
    if(!film.blank)film.showFinal('fallback');
   });
  }
  if(quiet||film.complete||drawing)return;
  if(music.prepareContext())music.loadPencil().catch(()=>{});
  drawing=film.prime(name=>loader.videoURL(name))
   .then(async()=>{
    // Let the preferred movie decode first. During playback the spare format
    // would compete with the visible book, so only warm it when idle.
    await idle();
    if(!loader.abort.signal.aborted&&!quiet&&!film.complete&&!film.triedAlternate)film.download(1-film.sourceIndex).catch(()=>{});
   }).catch(()=>{if(!film.disposed)film.showFinal('fallback');});
 }).catch(error=>console.warn('Castle media unavailable.',error.message));
}
setAnimationProbe(()=>turning||playing||activePrep>0||openPrompt.classList.contains('arriving')||chapterIntro.active||film?.playWanted||scene?.completion||scene?.framing||
 ['waiting','curling','pulse'].includes(canvas.dataset.pageHint)||chapter?.actor.motion||chapter?.actor.change||
 ['turning','clearing','prepared','intro','revealing'].includes(chapter?.mode)||['intro','running'].includes(journey?.state)||
 (adventure?.active&&adventure.state!=='idle'&&(adventure.state!=='lit'||chapter?.workshop.loaded))||
 document.querySelector('.collection-layer:not([hidden])'));
async function warmStory(){
 const signal=loader.abort.signal;
 // Let the requested spread paint before any speculative request starts.
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 if(signal.aborted)return;
 if(scene){scene.warmFilmCompositor();prepareCastleMedia();}
 const warmFarAssets=async()=>{
  const warmCollections=()=>import('./workshop/collection-viewer.js').then(m=>m.warmCollections(signal)).catch(console.warn);
  const workshopEntry=index===WORKSHOP_PAGE||!scene;
  if(workshopEntry)warmCollections();
  // Leave a brief window for immediate cover input before warming distant chapters.
  await new Promise(resolve=>setTimeout(resolve,120));
  if(signal.aborted)return;
  await idle();
  if(signal.aborted)return;
  if(!workshopEntry)warmCollections();
  if(scene){
   loader.startStage('castlePlaying');
   if(index===WORKSHOP_PAGE)prepareReturn().catch(console.warn);
   prepareRig(true).then(async()=>{
    await idle();
    if(!signal.aborted)await chapter.prepare(true);
    await idle();
    if(!signal.aborted)await prepareJourney(true);
   }).catch(console.warn);
  }
 };
 warmFarAssets().catch(console.warn);
 if(!scene)return;
 // Re-evaluate distance after each yield so navigation changes the order.
 const pending=new Set(copy[lang].chapters.map((_,i)=>i));
 while(pending.size){
  await idle();
  if(signal.aborted)return;
  const distance=i=>Math.abs(i-index);
  const i=[...pending].sort((a,b)=>distance(a)-distance(b)||b-a)[0];
  pending.delete(i);
  const page=copy[lang].chapters[i];
  scene.renderer.initTexture(scene.texture(page.left));
  await idle();
  if(signal.aborted)return;
  scene.renderer.initTexture(scene.texture(page.right,page,lang));
  if(i===2&&index<2&&!quiet){
   await idle();
   if(signal.aborted)return;
   scene.preparePageCurl();
  }
 }
 await idle();
 if(signal.aborted||index===WORKSHOP_PAGE||directWorkshop)return;
 await prepareCastleArt(true);
 await idle();
 if(!signal.aborted)await chapter.warmTransitions();
}
async function prepareStory(){

 retry.hidden=true;document.querySelector('#loading-detail').textContent=loadingText.detail;setLoadingProgress();
 const workshop=location.hash==='#workshop';
 const directJourney=location.hash==='#journey';
 // Sound is optional. Keep decoding in parallel without blocking the book.
 music.prepare().catch(()=>{});
 const results=await Promise.allSettled([
  workshop&&scene&&prepareRig().then(()=>chapter.prepare()),
  directJourney&&scene&&prepareJourney()
 ]);
 if(results.some(result=>result.status==='rejected')){document.querySelector('#loading-detail').textContent=loadingText.error;retry.hidden=false;return;}
 // Settle the GPU and requested spread beneath the same screen that was painted
 // by index.html. In particular, a chapter URL must never reveal the cover first.
 await scene?.ready;
 directWorkshop=location.hash==='#workshop';
 if(location.hash&&location.hash!=='#cover')await go(chapterIndex(lang,location.hash),{immediate:true});
 if(directWorkshop&&scene&&!chapter?.workshop.loaded){document.querySelector('#loading-detail').textContent=loadingText.error;retry.hidden=false;return;}
 if(!quiet&&index===TITLE_PAGE)scene?.preparePageCurl();
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 setLoadingProgress(100);music.setEnabled(true);
 loading.classList.add('leaving');
 if(!quiet)await new Promise(resolve=>{const done=()=>{loading.removeEventListener('transitionend',ended);clearTimeout(timer);resolve();};const ended=event=>{if(event.target===loading&&event.propertyName==='opacity')done();};const timer=setTimeout(done,1100);loading.addEventListener('transitionend',ended);});
 loading.hidden=true;startupReady=true;ui.inert=false;render();coverCopy.inert=false;
 // Only the first reveal, never a menu dismissal or a return to the cover.
 if(!quiet&&!openPrompt.disabled){
  await new Promise(resolve=>{
   let done=false;
   const settle=()=>{if(done)return;done=true;clearTimeout(timer);openPrompt.removeEventListener('animationend',settle);openPrompt.removeEventListener('animationcancel',settle);openPrompt.classList.remove('arriving');resolve();};
   const timer=setTimeout(settle,900);
   openPrompt.addEventListener('animationend',settle,{once:true});
   openPrompt.addEventListener('animationcancel',settle,{once:true});
   openPrompt.classList.add('arriving');
  });
 }
 warmStory().catch(console.warn);
}
async function boot(){
 // Give the inline meter a composited frame before synchronous WebGL setup.
 if(!quiet&&!document.hidden&&!performance.getEntriesByName('first-contentful-paint').length){
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 }
 try{scene=new BookScene(canvas,()=>document.documentElement.dataset.texture='ready');scene.getReadingView=getReadingView;scene.onCompletionChange=syncNavigation;document.documentElement.dataset.renderer='webgl';}
 catch(error){document.documentElement.dataset.renderer='fallback';document.documentElement.dataset.texture='ready';console.warn('WebGL unavailable; using accessible book pages.',error.message);}
 chapterIntro=new ChapterIntro(stage,scene||null,()=>lang,text=>document.querySelector('#announcement').textContent=text);
 if(filmTest){if(scene)window.__peiryBook=scene;window.__peiryChapterIntro=chapterIntro;}
 render();
 retry.addEventListener('click',prepareStory);
 await prepareStory();
}
boot();
