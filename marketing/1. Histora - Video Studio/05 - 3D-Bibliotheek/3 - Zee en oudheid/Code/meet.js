// node render.cjs meet.js <uitmap> 0 1 : drukt per onderdeel de maat af (breedte x hoogte boven y=0 x lengte, diepgang)
import './liggend.js'
import {T} from './lib.js'
import {ding,maakN,leeg} from './lab.js'
window.frame=()=>{let out=[];for(let n in maakN){let o=ding(n);o.updateWorldMatrix(true,true);let b=new T.Box3;o.traverse(q=>{if(q.isMesh&&!q.isInstancedMesh&&!q.userData.inkt&&q.visible&&q.geometry.attributes.position){q.geometry.computeBoundingBox();b.union(q.geometry.boundingBox.clone().applyMatrix4(q.matrixWorld))}});out.push([n,(b.max.x-b.min.x).toFixed(1),b.max.y.toFixed(1),(b.max.z-b.min.z).toFixed(1),b.min.y.toFixed(1)].join(' '))}for(let l of out)console.log('MAAT',l);let c=document.createElement('canvas');return c.toDataURL('image/jpeg')}
