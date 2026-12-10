import {journeyCopy,journeyLinks} from '../content/journey.js';
import {chapterIntros} from '../content/chapters.js';
import {spreadOverlayBox} from '../chapter-intro.js';
import './journey.css';

function linkButton(item,lang){
 const label=item.label[lang];
 const src=`${import.meta.env.BASE_URL}assets/${item.icon}`;
 return `<a class="journey-brand-link" data-brand="${item.id}" href="${item.href}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}"><img class="brand-logo brand-logo-${item.id}" src="${src}" alt="" aria-hidden="true" draggable="false"><span class="sr-only">${label}</span></a>`;
}

function panelMarkup(t,lang){
 return `<section class="journey-glass-panel" role="region" aria-labelledby="journey-panel-heading">
  <div class="journey-glass-head">
   <svg class="journey-bow" viewBox="0 0 46 24" aria-hidden="true"><path d="M23 12C15 2 3 4 4 13c1 7 11 7 19-1Zm0 0c8-10 20-8 19 1-1 7-11 7-19-1Z" fill="#f7a9ca" stroke="#c8799e" stroke-width="1.6" stroke-linejoin="round"/><circle cx="23" cy="12" r="3.4" fill="#ffe18d" stroke="#c8799e" stroke-width="1.4"/></svg>
   <h3 id="journey-panel-heading">${t.subtitle}</h3>
  </div>
  <div class="journey-glass-groups">
   <div class="journey-glass-group journey-glass-social" data-link-page="social">
    <span class="journey-page-tag"><span aria-hidden="true">✿</span> ${t.socialTitle}</span>
    <div class="journey-brand-row">${journeyLinks.social.map(item=>linkButton(item,lang)).join('')}</div>
   </div>
   <div class="journey-glass-group journey-glass-shop" data-link-page="shop">
    <span class="journey-page-tag"><span aria-hidden="true">♡</span> ${t.shopTitle}</span>
    <div class="journey-brand-row journey-brand-row-shop">${journeyLinks.shop.map(item=>linkButton(item,lang)).join('')}</div>
   </div>
  </div>
 </section>`;
}

export class JourneyUI{
 constructor(stage,book,getLanguage,announce){
  this.stage=stage;this.book=book;this.lang=getLanguage;this.announce=announce;
  this.visible=false;this.phase='idle';this.renderedLang=null;
  this.root=document.createElement('section');
  this.root.id='journey-ui';
  this.root.hidden=true;
  stage.append(this.root);
 }
 sync({visible,phase}){
  const lang=this.lang();
  const prevPhase=this.phase;
  const wasVisible=this.visible;
  this.visible=Boolean(visible);
  this.phase=phase||'idle';
  if(!this.visible){
   this.root.hidden=true;
   this.root.innerHTML='';
   this.renderedLang=null;
   return;
  }
  this.root.hidden=false;
  if(this.phase==='intro'&&prevPhase!=='intro'){
   this.announce(chapterIntros.journey[lang].label);
  }
  if(this.phase==='running'&&prevPhase!=='running'){
   this.announce(journeyCopy[lang].running);
  }
  if(this.phase==='done'&&(prevPhase!=='done'||!wasVisible)){
   this.announce(journeyCopy[lang].finished);
  }
  this.render();
  this.position();
 }
 render(){
  if(!this.visible)return;
  const lang=this.lang(),t=journeyCopy[lang],introLabel=chapterIntros.journey[lang].label;
  this.root.setAttribute('aria-label',t.title);
  this.root.dataset.phase=this.phase;
  const wantLabel=this.phase==='intro'||this.phase==='running'||this.phase==='done';
  const wantTitle=this.phase==='running'||this.phase==='done';
  const wantPanel=this.phase==='done';

  let desc=this.root.querySelector(':scope > p.sr-only');
  if(!desc){
   desc=document.createElement('p');
   desc.className='sr-only';
   this.root.prepend(desc);
  }
  desc.textContent=t.description;

  // Persistent "3 / onward" label stays permanently mounted across intro -> running -> done (never fades out).
  let label=this.root.querySelector('#journey-sky-label');
  if(wantLabel){
   if(!label){
    label=document.createElement('p');
    label.id='journey-sky-label';
    label.className='chapter-intro-label journey-sky-label';
    label.dataset.chapterLabel='';
    this.root.append(label);
   }
   if(label.textContent!==introLabel)label.textContent=introLabel;
  }else if(label){
   label.remove();
  }

  // Mount "旅程，還在繼續" (no stars) once when running begins, staying mounted into done.
  let heading=this.root.querySelector('#journey-sky-heading');
  if(wantTitle){
   if(!heading){
    heading=document.createElement('h2');
    heading.id='journey-sky-heading';
    heading.className='journey-sky-title';
    this.root.append(heading);
   }
   if(heading.textContent!==t.title)heading.textContent=t.title;
  }else if(heading){
   heading.remove();
  }

  // Mount frosted-glass panel over the lower road once the character disappears.
  let panel=this.root.querySelector('.journey-glass-panel');
  if(wantPanel){
   if(!panel||this.renderedLang!==lang){
    panel?.remove();
    this.root.insertAdjacentHTML('beforeend',panelMarkup(t,lang));
   }
  }else if(panel){
   panel.remove();
  }
  this.renderedLang=lang;
 }
 position(){
  if(this.root.hidden)return;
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
 dispose(){this.root.remove();}
}
