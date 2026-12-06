// A browser idle callback can still run between two animation frames. Check
// interaction again after every yield and grant at most one upload per frame.
let busy=()=>false,lastInput=-Infinity;
const queue=[];
const urgent=[];
function schedule(){
 requestAnimationFrame(()=>{
  const run=()=>{
   if(document.hidden||performance.now()-lastInput<350||busy()){
    setTimeout(schedule,100);
    return;
   }
   const next=urgent.shift()||queue.shift();
   if(queue.length||urgent.length)schedule();
   next();
  };
  if(window.requestIdleCallback)requestIdleCallback(run,{timeout:urgent.length?100:800});
  else setTimeout(run,16);
 });
}
export function setAnimationProbe(probe){
 busy=probe;
 for(const type of ['pointerdown','pointermove','keydown','wheel']){
  window.addEventListener(type,event=>{
   if(type!=='pointermove'||event.buttons)lastInput=performance.now();
  },{passive:true,capture:true});
 }
}
export function idle(priority=false){
 return new Promise(resolve=>{
  const pending=queue.length+urgent.length;
  (priority?urgent:queue).push(resolve);
  if(!pending)schedule();
 });
}
