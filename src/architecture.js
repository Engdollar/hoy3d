import * as THREE from 'three';
import {towers} from './data.js';
// Original conceptual architecture, not a scan or reconstruction of Dubai.
export const towerLayout={A:{x:-45,z:0,w:25,d:22},B:{x:0,z:-12,w:28,d:24},C:{x:45,z:5,w:27,d:23}};
export const floorHeight=3.4, podium=5;
export function floorPose(id,floor){const t=towerLayout[id];return new THREE.Vector3(t.x,podium+(floor-.5)*floorHeight,t.z+t.d/2+1.5)}
export function buildCollection(){
 const group=new THREE.Group(), geometry=new THREE.BoxGeometry(1,1,1);
 const materials={stone:new THREE.MeshStandardMaterial({color:0xd9d0bb,roughness:.72}),metal:new THREE.MeshStandardMaterial({color:0x9caaac,metalness:.75,roughness:.25}),gold:new THREE.MeshStandardMaterial({color:0xd5af6c,metalness:.6,roughness:.28}),road:new THREE.MeshStandardMaterial({color:0x39464a}),green:new THREE.MeshStandardMaterial({color:0x557753}),water:new THREE.MeshStandardMaterial({color:0x439eb4,metalness:.35,roughness:.19}),dark:new THREE.MeshStandardMaterial({color:0x455760,roughness:.4,metalness:.4})};
 function box(p,w,h,d,x,y,z,m){const o=new THREE.Mesh(geometry,m);o.scale.set(w,h,d);o.position.set(x,y,z);p.add(o);return o}
 function glazing(c1,c2){const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');let g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,c1);g.addColorStop(.5,c2);g.addColorStop(1,c1);x.fillStyle=g;x.fillRect(0,0,256,128);for(let i=0;i<8;i++){x.fillStyle=i%3===1?'#d8c5a535':'#102b4030';x.fillRect(i*32+2,5,30,118);x.fillStyle='#bfcacc';x.fillRect(i*32,0,2,128);x.fillStyle='#dfe8e74a';x.fillRect(i*32+4,8,2,106)}x.fillStyle='#e3ddd0';x.fillRect(0,0,256,3);x.fillRect(0,125,256,3);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:tex,metalness:.55,roughness:.28})}
 const glass=[glazing('#395e70','#92b3be'),glazing('#3c536b','#9baebd'),glazing('#46666a','#aec6c5')];
 box(group,420,1,360,0,-.6,0,materials.road);box(group,140,1,82,0,.2,0,materials.stone);box(group,138,3,80,0,1.9,0,materials.dark);box(group,138,.4,80,0,3.6,0,materials.stone);
 box(group,33,.13,13,0,3.88,27,materials.water);for(const z of [19.5,34.5])box(group,35,.24,1.5,0,3.9,z,materials.stone);
 const treeGeo=new THREE.SphereGeometry(1,10,8);for(let i=0;i<25;i++){let x=-63+i*5.2,z=i%2?36:38;box(group,.22,2,.22,x,4.85,z,materials.metal);const crown=new THREE.Mesh(treeGeo,materials.green);crown.position.set(x,6.2,z);crown.scale.set(1.35,1.65,1.35);group.add(crown)}
 for(const [i,t] of towers.entries()){const p=towerLayout[t.id],tower=new THREE.Group();tower.name=`TOWER_${t.id}`;tower.position.set(p.x,0,p.z);group.add(tower);box(tower,p.w+3,podium,p.d+3,0,podium/2,0,materials.stone);for(let f=1;f<=t.floors;f++){let step=t.id==='B'&&f>32?.79:t.id==='C'&&f>23?.85:t.id==='A'&&f>30?.91:1;let w=p.w*step,d=p.d*step,y=podium+(f-1)*floorHeight;let fg=new THREE.Group();fg.name=`FLOOR_${String(f).padStart(2,'0')}`;fg.userData={tower:t.id,floor:f};fg.position.y=y;tower.add(fg);box(fg,w-.3,floorHeight-.22,d-.3,0,floorHeight/2,0,glass[i]);box(fg,w+.6,.25,d+.6,0,.13,0,f%8===0?materials.gold:materials.stone);box(fg,w*.82,.2,1.7,0,.14,d/2+.6,materials.stone);box(fg,w*.82,.9,.065,0,.72,d/2+1.4,materials.metal);for(const x of [-w/2+.15,w/2-.15])box(fg,.25,floorHeight,.24,x,floorHeight/2,d/2,materials.stone)}const top=podium+t.floors*floorHeight;box(tower,p.w*.78,.6,p.d*.78,0,top+.15,0,materials.stone);box(tower,p.w*.48,3.2,p.d*.48,0,top+1.9,0,materials.dark);box(tower,p.w*.52,.25,p.d*.52,0,top+3.6,0,materials.gold)}
 // Distant massing, not identifiable real buildings.
 for(let i=0;i<24;i++){const h=24+(i*39%78),x=(i%12-5.5)*29,z=-75-Math.floor(i/12)*35;box(group,14+(i%4)*2,h,17,x,h/2,z,materials.dark);box(group,12,2,14,x,h+1,z,materials.metal)}
 return group;
}
