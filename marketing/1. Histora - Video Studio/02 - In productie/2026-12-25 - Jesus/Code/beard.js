import * as T from './three.module.js'
// one closed shell from ear to ear and under the chin, with rows of curls on it: no bare jaw from any side
export function beard(h,{E},c=0x3a2320,full=1){
 let sm=(a,b,x)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},top=a=>-.69+.12*sm(.25,.6,a)+.62*sm(.62,1.35,a),dir=(a,y,R)=>{let q=Math.sqrt(Math.max(0,1-y*y));return [R*q*Math.sin(a),R*y,R*q*Math.cos(a)]}
 let P=[],I=[],n=52,m=12;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){let a=(i/n*2-1)*1.95,t=top(Math.abs(a)),y=t+(-.995-t)*j/m;P.push(...dir(a,y,1.05+.05*Math.sin(j/m*Math.PI)*full))}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*(m+1)+j,b=a+m+1;I.push(a,a+1,b,b,a+1,b+1)}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();let o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:1,side:T.DoubleSide}));o.castShadow=true;h.add(o)
 for(let k=0;k<4;k++)for(let i=-8;i<=8;i++){let a=(i+(k%2)*.5)*.215,t=top(Math.abs(a)),y=t+(-.93-t)*(k+.15)/3.4,[X,Y,Z]=dir(a,y,1.07);if(Math.abs(a)>1.85)continue;let e=E(h,c,X,Y-.02,Z,.135,.13,.1);e.rotation.y=a}
 for(let i=-3;i<=3;i++)E(h,c,i*.15,-.9-.13*full+.03*i*i,.62,.13,.2*full,.16)
 for(let j of [-1,1])E(h,c,j*.17,-.4,.915,.185,.05,.06).rotation.z=-j*.2
}
