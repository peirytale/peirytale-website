import {edgeCopy} from '../content/book.js';

// One pair per reading. A view change, dialog or pause only hides a hint.
// Dismiss it on intentional motion, never on the guide's automatic entrance.
export class EdgeHint {
  constructor(stage){
    this.side='left';
    this.visited=false;
    const hint=this.hint=document.createElement('span');
    hint.className='workshop-edge';
    hint.hidden=true;
    hint.setAttribute('role','img');
    hint.innerHTML=`<svg aria-hidden="true" viewBox="0 0 64 42">
      <defs>
        <linearGradient id="workshop-ink" gradientUnits="userSpaceOnUse" x1="8" y1="21" x2="55" y2="21">
          <stop stop-color="#df789e"/>
          <stop offset=".58" stop-color="#ee94b2"/>
          <stop offset="1" stop-color="#c49bc9"/>
        </linearGradient>
      </defs>
      <path d="M8 21H55"/>
      <path d="M21 10 8 21l12 11.5"/>
    </svg>`;
    stage.append(hint);
    stage.addEventListener('workshop:wardrobe',()=>{
      if(this.visited)return;
      this.visited=true;
      this.side='right';
      hint.hidden=true;
    });
  }
  moved(){
    if(this.hint.hidden)return;
    this.side=null;
    this.hint.hidden=true;
  }
  sync(ready,lang){
    const hint=this.hint;
    const show=Boolean(ready&&this.side);
    if(hint.hidden===show)hint.hidden=!show;
    if(!show||this.lastLang===lang&&hint.dataset.side===this.side)return;
    this.lastLang=lang;
    hint.dataset.side=this.side;
    hint.setAttribute('aria-label',edgeCopy[lang][this.side]);
  }
}
