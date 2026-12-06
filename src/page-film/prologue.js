import {castlePrologue,pageFilmMedia} from '../content/page-film.js';

const clamp=value=>Math.max(0,Math.min(1,value));

export class CastlePrologue {
 constructor(stage){
  this.progress=0;
  this.root=document.createElement('div');
  this.root.className='castle-prologue';
  this.root.hidden=true;
  // The castle spread also contains the full poem in its reading description.
  this.root.setAttribute('aria-hidden','true');
  const verse=document.createElement('div');
  verse.className='castle-prologue-verse';
  this.lines=castlePrologue['zh-TW'].lines.map(()=>verse.appendChild(document.createElement('span')));
  this.root.append(verse);
  stage.append(this.root);
 }
 sync(state,lang,drawing,scene){
  if(state.state==='finished'||state.state==='fallback')this.progress=0;
  const visible=drawing&&state.active&&state.frames>0&&state.duration>0&&Number.isFinite(state.duration)
    &&(state.state==='playing'||state.state==='waiting');
  if(this.root.hidden===visible)this.root.hidden=!visible;
  if(!visible)return;
  if(this.root.lang!==lang){
   const copy=castlePrologue[lang];
   this.root.lang=lang;
   this.lines.forEach((line,i)=>{line.textContent=copy.lines[i];});
  }
  const time=state.presentedTime>=0?state.presentedTime:state.time;
  // A recovering decoder can briefly report an older frame. Hold the verse
  // until it catches up, without replaying a change already shown.
  this.progress=Math.max(this.progress,clamp(time/state.duration));
  const progress=this.progress;
  // Use the presented movie frame for both boundaries and fades. Stalling or
  // restoring the decoder therefore also holds or restores the lettering.
  // The longer opening thought gets six seconds of the ten-second drawing.
  const crossfade=.06;
  const second=clamp(.5+(progress-pageFilmMedia.verseChange)/crossfade);
  this.lines[0].style.opacity=String(1-second);
  this.lines[1].style.opacity=String(second);
  this.root.style.opacity=String(Math.min(clamp(progress/.035),clamp((1-progress)/.045)));
  if(this.layout===scene.layout)return;
  this.layout=scene.layout;
  const project=scene.pageProjection(),point=project([480,550]),edge=project([890,550]);
  const halfWidth=Math.min(Math.abs(edge.x-point.x),point.x,scene.width-point.x);
  this.root.style.setProperty('--verse-width',Math.max(1,halfWidth*2)+'px');
  this.root.style.left=point.x+'px';
  this.root.style.top=point.y+'px';
 }
}
