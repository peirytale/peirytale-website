const m=[[15,110,208,136,103],[8,99,198,135,99],[13,89,199,128,74],[13,113,205,119,103],[16,108,200,117,96],[21,111,206,126,97],[14,89,200,128,70],[18,111,205,132,103]],h=[144,136,132,123,115,118,129,134],d=c=>c.toFixed(5),g=`
vec2 guideSource(vec2 uv, float row) {
  vec3 levels;
  vec2 skull;
  float bodyX;
  ${m.map(([c,r,t,u,i],o)=>`${o?"else ":""}${o<7?"if(row<"+(o+.5)+")":""}{levels=vec3(${[c,r,t].map(d)}); skull=vec2(${d(u)},${d(i)});bodyX=${d(h[o])};}`).join(`
`)}
  vec2 p=uv*256.;
  float y=p.y;
  float sourceY=y<102.?mix(levels.x,levels.y,(y-14.)/88.):
                y<202.?mix(levels.y,levels.z,(y-102.)/100.):
                y<218.?mix(levels.z,218.,(y-202.)/16.):y;
  float head=1.-smoothstep(100.,146.,y);
  return vec2(mix(bodyX+(p.x-128.),skull.x+(p.x-128.)*skull.y/88.,head),sourceY)/256.;
}`;function M(c,r,t){const[u,i,o,p,x]=m[t],k=c.getContext("2d"),v=[[14,u],[102,i],[202,o],[218,218],[256,256]];function f(e){const s=v.findIndex(([$],b)=>b>0&&$>=e),[n,l]=v[s-1],[y,a]=v[s];return l+(e-n)*(a-l)/(y-n)}for(let e=0;e<256;e++){const s=Math.max(0,Math.min(1,(e+.5-100)/46)),n=1-s*s*(3-2*s),l=1+n*(x/88-1),y=(1-n)*(h[t]-128)+n*(p-128*x/88),a=f(e);a<0||k.drawImage(r,t%4*256,1024+Math.floor(t/4)*256+a,256,f(e+1)-a,-y/l,e,256/l,1)}}export{M as d,g,m as l};
