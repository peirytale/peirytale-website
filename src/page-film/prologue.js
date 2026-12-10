import {castlePrologue,pageFilmMedia} from '../content/page-film.js';

const clamp=value=>Math.max(0,Math.min(1,value));

export class CastlePrologue {
 constructor(stage){
  this.progress=0;
  this.leadRevealed=false;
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
 resetLead(){
  this.leadRevealed=false;
 }
 sync(state,lang,drawing,scene,leadOpacity=0){
  const completed=Boolean(state&&(state.state==='finished'||state.state==='fallback'));
  if(!drawing||completed){
   this.progress=0;
   this.leadRevealed=false;
   this.root.hidden=true;
   return;
  }
  if(leadOpacity>=.98)this.leadRevealed=true;
  const playingFilm=Boolean(state&&state.active&&state.frames>0&&state.duration>0&&Number.isFinite(state.duration)
    &&(state.state==='playing'||state.state==='waiting'));
  const leading=leadOpacity>0||this.leadRevealed;
  const visible=playingFilm||leading;
  if(this.root.hidden===visible)this.root.hidden=!visible;
  if(!visible)return;
  if(this.root.lang!==lang){
   const copy=castlePrologue[lang];
   this.root.lang=lang;
   this.lines.forEach((line,i)=>{line.textContent=copy.lines[i];});
  }
  if(playingFilm){
   const time=state.presentedTime>=0?state.presentedTime:state.time;
   // A recovering decoder can briefly report an older frame. Hold the verse
   // until it catches up, without replaying a change already shown.
   this.progress=Math.max(this.progress,clamp(time/state.duration));
   const progress=this.progress;
   const crossfade=.06;
   const second=clamp(.5+(progress-pageFilmMedia.verseChange)/crossfade);
   this.lines[0].style.opacity=String(1-second);
   this.lines[1].style.opacity=String(second);
   const enterOpacity=this.leadRevealed?1:Math.max(leadOpacity,clamp(progress/.035));
   this.root.style.opacity=String(Math.min(enterOpacity,clamp((1-progress)/.045)));
  }else{
   this.lines[0].style.opacity='1';
   this.lines[1].style.opacity='0';
   this.root.style.opacity=String(this.leadRevealed?1:clamp(leadOpacity));
  }
  if(this.layout===scene.layout)return;
  this.layout=scene.layout;
  const project=scene.pageProjection(),point=project([480,550]),edge=project([890,550]);
  const halfWidth=Math.min(Math.abs(edge.x-point.x),point.x,scene.width-point.x);
  this.root.style.setProperty('--verse-width',Math.max(1,halfWidth*2)+'px');
  this.root.style.left=point.x+'px';
  this.root.style.top=point.y+'px';
 }
}
