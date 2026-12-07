import {laterStages} from './content/loading.js';
const asset=name=>`${import.meta.env.BASE_URL}assets/${name}`;
export class AssetLoader{
 constructor(){this.abort=new AbortController();this.stages=new Map();this.urls=new Map();this.cache=new Map();}
 async fetchBytes(name,signal=this.abort.signal){
  const response=await fetch(asset(name),{signal});if(!response.ok)throw Error(`Unable to load ${name}`);
  return response.blob();
 }
 load(name,signal){if(!this.cache.has(name)){const task=this.fetchBytes(name,signal).catch(error=>{this.cache.delete(name);throw error;});this.cache.set(name,task);}return this.cache.get(name);}
 async videoURL(name){
  const signal=AbortSignal.any([this.abort.signal,AbortSignal.timeout(25000)]);
  const blob=await this.load(name,signal);
  if(this.abort.signal.aborted)throw this.abort.signal.reason;
  if(!this.urls.has(name))this.urls.set(name,URL.createObjectURL(blob));
  return this.urls.get(name);
 }
 prepareVideo(names){
  return Object.fromEntries(names.map(name=>[name,this.videoURL(name).catch(()=>null)]));
 }
 startStage(stage){if(this.stages.has(stage))return this.stages.get(stage);const task=(async()=>{
  for(const name of laterStages[stage]||[]){
   if(this.abort.signal.aborted)return;
   try{await this.load(name);}catch{/* Visible chapters retry failed requests. */}
  }
 })();this.stages.set(stage,task);return task;}
 dispose(){this.abort.abort();for(const url of this.urls.values())URL.revokeObjectURL(url);this.urls.clear();}
}
