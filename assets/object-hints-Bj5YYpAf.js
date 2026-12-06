import{r as d,o as h,t as g}from"./index-XcMOmSX9.js";const u=new Map([["dress-teacups",[91,337,1.12,-12]],["dress-patchwork",[182,273,.89,14]],["sewing-machine",[362,296,1.15,9]],["book-patchwork",[625,193,1,-10]],["book-rose-stripe",[581,285,.78,14]],["book-horizontal-pink",[681,387,.88,-7]],["fabric-strawberry",[789,328,.93,-11]],["fabric-rose",[892,395,1.07,12]]]);function $(t){return h.map(({id:e,kind:a,polygon:s})=>{const o=s.map(g),i=o.reduce((c,l)=>c+l[0],0)/o.length,f=o.reduce((c,l)=>c+l[1],0)/o.length,n={dress:92,machine:70,book:27,fabric:50}[a],r=u.get(e),p=r?`<g transform="translate(${r[0]} ${r[1]}) rotate(${r[3]}) scale(${r[2]})"><g class="hint-radiance"><use href="#${t}-spark"/></g></g>`:"";return`<g data-reflection="${e}"><ellipse cx="${i}" cy="${f}" rx="${n}" ry="${n*(a==="machine"?.77:1.35)}" fill="url(#${t}-wash)"/>${p}</g>`}).join("")}function m(t){return`<radialGradient id="${t}-wash">
   <stop stop-color="#fff5da" stop-opacity=".20"/><stop offset="1" stop-color="#ffe9cd" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="${t}-glow">
   <stop stop-color="#fffef2"/><stop offset=".17" stop-color="#fff8d9" stop-opacity=".94"/>
   <stop offset=".43" stop-color="#ffe8bf" stop-opacity=".48"/>
   <stop offset=".76" stop-color="#f6c9ba" stop-opacity=".15"/>
   <stop offset="1" stop-color="#f6c9ba" stop-opacity="0"/>
  </radialGradient>
  <g id="${t}-spark" fill="url(#${t}-glow)">
   <circle r="44"/>
   <ellipse rx="6" ry="49"/><ellipse rx="39" ry="5"/>
   <ellipse rx="4" ry="25" transform="rotate(48)"/><ellipse rx="3" ry="30" transform="rotate(-46)"/>
   <path fill="#fffef4" d="M0 -19 Q1 -2 13 0 Q1 2 0 19 Q-1 2 -13 0 Q-1 -2 0 -19Z"/>
   <circle cx="22" cy="-20" r="7"/><circle cx="-24" cy="14" r="5"/><circle cx="15" cy="24" r="4"/>
  </g>`}let y=0;class w{constructor(){this.shapeId="workshop-light-"+ ++y}setVisible(e){e?this.entered??(this.entered=performance.now()):this.entered=null}markup(e=!1){if(this.entered==null)return"";const a=(performance.now()-this.entered)%5e3,s=this.shapeId,o=s+"-guide",i=e?`<radialGradient id="${s}-fade"><stop offset=".86" stop-color="black"/><stop offset="1" stop-color="white"/></radialGradient><mask id="${o}" maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="672"><rect width="960" height="672" fill="white"/><ellipse data-guide-cutout rx=".55" ry=".76" transform="scale(0)" fill="url(#${s}-fade)"/></mask>`:"";return`<svg class="workshop-object-hints" style="--hint-delay:-${a}ms" viewBox="0 0 ${d.size.join(" ")}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs>${m(s)}${i}</defs><g ${e?'mask="url(#'+o+')"':""}>${$(s)}</g></svg>`}}export{w as O};
