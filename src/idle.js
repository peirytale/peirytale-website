// A browser idle callback can still run between two animation frames. Check
// interaction again after every yield and grant at most one upload per frame.
let busy=()=>false,lastInput=-Infinity;
const queue=[];
function schedule(){
 requestAnimationFrame(()=>{
  const run=()=>{
   if(document.hidden||performance.now()-lastInput<350||busy()){
    setTimeout(schedule,100);
    return;
   }
   const next=queue.shift();
   if(queue.length)schedule();
   next();
  };
  if(window.requestIdleCallback)requestIdleCallback(run,{timeout:800});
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
export function idle(){
 return new Promise(resolve=>{
  if(queue.push(resolve)===1)schedule();
 });
}
