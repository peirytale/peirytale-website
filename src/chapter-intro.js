import {chapterIntros,chapterIntroTiming,chapterIntroHoldFor,chapterIntroDurationFor} from './content/chapters.js';
import './chapter-intro.css';

const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};

export function spreadOverlayBox(stage,book){
 const portrait=stage.dataset.readingPortrait==='true';
 if(book){
  const project=book.pageProjection();
  const corners=[[8,8],[952,8],[952,664],[8,664]].map(project);
  const left=Math.min(...corners.map(p=>p.x)),top=Math.min(...corners.map(p=>p.y));
  const width=Math.max(...corners.map(p=>p.x))-left,height=Math.max(...corners.map(p=>p.y))-top;
  if(portrait&&width>book.width+1){
   const clampedTop=Math.max(54,top);
   return {left:0,top:clampedTop,width:book.width,height:Math.min(book.height-clampedTop-64,height)};
  }
  return {left,top,width,height};
 }
 const r=stage.querySelector('.spread')?.getBoundingClientRect();
 if(!r)return null;
 const bounds=stage.getBoundingClientRect();
 if(portrait&&r.width>bounds.width+1){
  const clampedTop=Math.max(54,r.y-bounds.y);
  return {left:0,top:clampedTop,width:bounds.width,height:Math.min(bounds.height-clampedTop-64,r.height)};
 }
 return {left:r.x-bounds.x,top:r.y-bounds.y,width:r.width,height:r.height};
}

export class ChapterIntro{
 constructor(stage,book,getLanguage,announce){
  this.stage=stage;this.book=book;this.lang=getLanguage;this.announce=announce;
  this.root=document.createElement('div');
  this.root.id='chapter-intro';
  this.root.hidden=true;
  this.root.setAttribute('aria-live','polite');
  stage.append(this.root);
  this.chapterId=null;this.renderedKey=null;this.active=false;this.elapsed=0;this.frame=0;this.last=null;
  this.manual=false;this.onDone=null;this.onProgress=null;this.paused=false;
 }
 duration(){
  return chapterIntroDurationFor(this.chapterId);
 }
 opacityAt(ms){
  const {fadeIn,fadeOut}=chapterIntroTiming;
  const hold=chapterIntroHoldFor(this.chapterId);
  if(ms<=0)return 0;
  if(ms<fadeIn)return smooth(ms/fadeIn);
  if(ms<fadeIn+hold)return 1;
  if(ms<fadeIn+hold+fadeOut)return 1-smooth((ms-fadeIn-hold)/fadeOut);
  return 0;
 }
 castleVerseLeadAt(ms){
  if(this.chapterId!=='castle')return 0;
  const {castleVerseLeadStart,castleVerseLeadDuration}=chapterIntroTiming;
  if(ms<=castleVerseLeadStart)return 0;
  return smooth((ms-castleVerseLeadStart)/castleVerseLeadDuration);
 }
 start(chapterId,{quiet=false,onProgress=null,onDone=()=>{}}={}){
  this.cancel();
  const entry=chapterIntros[chapterId];
  if(!entry){onDone();return;}
  if(quiet){
   this.root.dataset.chapter=chapterId;
   this.root.dataset.state='done';
   onDone();
   return;
  }
  this.chapterId=chapterId;
  this.active=true;
  this.manual=false;
  this.paused=false;
  this.elapsed=0;
  this.last=null;
  this.onProgress=onProgress;
  this.onDone=onDone;
  this.render();
  this.root.hidden=false;
  this.root.dataset.chapter=chapterId;
  this.root.dataset.state='showing';
  this.root.style.opacity='0';
  this.lastLayout=null;
  this.lastPortrait=null;
  this.position();
  const t=entry[this.lang()];
  this.announce?.(t.line?`${t.label} ${t.line}`:t.label);
  const step=now=>{
   if(!this.active||this.manual)return;
   if(this.paused||document.hidden){
    this.last=null;
    this.frame=requestAnimationFrame(step);
    return;
   }
   const dt=this.last==null?0:Math.min(100,Math.max(0,now-this.last));
   this.last=now;
   const total=this.duration();
   this.elapsed=Math.min(total,this.elapsed+dt);
   this.applyFrame();
   if(this.elapsed>=total){
    this.finish();
    return;
   }
   this.frame=requestAnimationFrame(step);
  };
  this.frame=requestAnimationFrame(step);
 }
 applyFrame(){
  this.root.style.opacity=String(this.opacityAt(this.elapsed).toFixed(4));
  this.position();
  this.onProgress?.(this.elapsed,this.castleVerseLeadAt(this.elapsed));
 }
 seek(ms){
  if(!this.active)return;
  this.manual=true;
  if(this.frame){cancelAnimationFrame(this.frame);this.frame=0;}
  const total=this.duration();
  this.elapsed=Math.max(0,Math.min(total,ms));
  this.applyFrame();
  if(this.elapsed>=total)this.finish();
 }
 setPaused(paused){
  this.paused=Boolean(paused);
  if(this.active){
   this.root.hidden=this.paused;
   if(!this.paused)this.last=null;
  }
 }
 render(){
  if(!this.chapterId)return;
  const entry=chapterIntros[this.chapterId];
  if(!entry)return;
  const lang=this.lang(),key=`${this.chapterId}:${lang}`;
  if(this.renderedKey===key)return;
  this.renderedKey=key;
  const t=entry[lang];
  this.root.lang=lang;
  this.root.innerHTML=`<p class="chapter-intro-label" data-chapter-label>${t.label}</p>${t.line?`<h2 class="chapter-intro-heading" data-chapter-heading>${t.line}</h2>`:''}`;
 }
 position(){
  if(this.root.hidden)return;
  const portrait=this.stage.dataset.readingPortrait;
  if(this.book&&this.lastLayout===this.book.layout&&this.lastPortrait===portrait)return;
  this.lastLayout=this.book?.layout??null;
  this.lastPortrait=portrait;
  const box=spreadOverlayBox(this.stage,this.book);
  if(!box)return;
  Object.assign(this.root.style,{
   left:`${box.left}px`,
   top:`${box.top}px`,
   width:`${box.width}px`,
   height:`${box.height}px`,
  });
  this.root.style.setProperty('--spread-w',`${box.width}px`);
  this.root.style.setProperty('--spread-h',`${box.height}px`);
 }
 finish(){
  if(!this.active)return;
  const done=this.onDone,progress=this.onProgress;
  this.elapsed=this.duration();
  progress?.(this.elapsed,this.castleVerseLeadAt(this.elapsed));
  this.stopTimer();
  this.active=false;
  this.onDone=null;
  this.onProgress=null;
  this.root.hidden=true;
  this.root.style.opacity='0';
  this.root.dataset.state='done';
  done?.();
 }
 cancel(){
  this.stopTimer();
  this.active=false;
  this.chapterId=null;
  this.renderedKey=null;
  this.lastLayout=null;
  this.lastPortrait=null;
  this.onDone=null;
  this.onProgress=null;
  this.elapsed=0;
  this.manual=false;
  this.paused=false;
  this.root.hidden=true;
  this.root.style.opacity='0';
  this.root.dataset.state='idle';
  delete this.root.dataset.chapter;
 }
 stopTimer(){
  if(this.frame){cancelAnimationFrame(this.frame);this.frame=0;}
  this.last=null;
 }
 dispose(){
  this.cancel();
  this.root.remove();
 }
}
