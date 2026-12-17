import {cp,mkdir,writeFile,stat,rename,rm,open} from 'node:fs/promises';
import {photos,rooms,photoURL} from '../src/data.js';
const agent='Hoy3D/1.0 (open-source property explorer)';
await mkdir('vendor/three',{recursive:true});
for(const p of ['build','examples/jsm','LICENSE'])await cp('node_modules/three/'+p,'vendor/three/'+p,{recursive:true});
if(process.argv.includes('--geometry-only')){console.log('3D runtime ready. Reference media downloads skipped.');process.exit(0)}
await mkdir('assets/photos',{recursive:true});await mkdir('assets/panoramas',{recursive:true});let failures=0;
function valid(b,kind){return kind==='hdr'?/^#\?(RADIANCE|RGBE)/.test(b.toString('ascii')):b[0]===255&&b[1]===216&&b[2]===255;}
async function existing(dest,kind){let f;try{if((await stat(dest)).size<10000)return false;f=await open(dest,'r');const b=Buffer.alloc(20);await f.read(b,0,b.length,0);return valid(b,kind)}catch{return false}finally{await f?.close()}}
async function save(url,dest,kind){if(await existing(dest,kind)){console.log('Cached',dest);return}const r=await fetch(url,{signal:AbortSignal.timeout(90000),headers:{'User-Agent':agent}});if(!r.ok)throw Error(`HTTP ${r.status}`);const b=Buffer.from(await r.arrayBuffer());if(b.length<10000||!valid(b.subarray(0,20),kind))throw Error('Unexpected file format or size');await writeFile(dest+'.part',b);await rename(dest+'.part',dest);console.log('Downloaded',dest,Math.round(b.length/1024),'KB')}
async function attempt(dest,fn){try{await fn()}catch(e){failures++;await rm(dest+'.part',{force:true});console.warn(dest,e.message)}}
for(const k of Object.keys(photos)){const dest=`assets/photos/${k}.jpg`;await attempt(dest,()=>save(photoURL(k),dest,'jpg'))}
for(const {pano} of rooms){const dest=`assets/panoramas/${pano}.hdr`;await attempt(dest,async()=>{if(await existing(dest,'hdr')){console.log('Cached',dest);return}const r=await fetch(`https://api.polyhaven.com/files/${pano}`,{signal:AbortSignal.timeout(30000),headers:{'User-Agent':agent}});if(!r.ok)throw Error(`API HTTP ${r.status}`);const a=await r.json(),spec=a.hdri?.['4k']?.hdr||a.hdri?.['2k']?.hdr;if(!spec?.url?.startsWith('https://'))throw Error('No HDR download');await save(spec.url,dest,'hdr')})}
console.log(failures?`${failures} media downloads failed. Retry setup; 3D remains available.`:'All reference assets ready.');if(failures&&process.argv.includes('--strict'))process.exitCode=1;
