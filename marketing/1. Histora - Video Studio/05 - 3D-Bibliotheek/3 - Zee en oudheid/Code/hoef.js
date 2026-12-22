// controle: laagste punt van de zichtbare delen van de strijdwagen, stilstaand en in galop
import './liggend.js'
import {T} from './lib.js'
import {ding} from './lab.js'
window.frame=()=>{let o=ding('strijdwagen'),zie=q=>{for(;q;q=q.parent)if(!q.visible)return false;return true};for(let [d,a] of [[0,0],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1]]){o.rijd(d,{amp:a});o.updateWorldMatrix(true,true);let L=[];o.traverse(q=>{if(q.isMesh&&!q.isInstancedMesh&&!q.userData.inkt&&zie(q)){q.geometry.computeBoundingBox();let a=q.geometry.attributes.position,v=new T.Vector3,m=9;for(let i=0;i<a.count;i++)m=Math.min(m,v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld).y);L.push(m)}});L.sort((x,y)=>x-y);console.log('LAAG',d,L.slice(0,5).map(x=>x.toFixed(2)).join(' '))}return document.createElement('canvas').toDataURL('image/jpeg')}
