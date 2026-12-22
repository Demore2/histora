def ed(fn,L):
    s=open(fn,encoding='utf-8').read()
    for a,b in L:
        if a not in s: print('MIST',fn,a[:80])
        s=s.replace(a,b)
    open(fn,'w',encoding='utf-8').write(s)
ed('env.js',[
("line=-99,soft=10","line=1e5,soft=10"),
("let q=min((cap-se)*.32,-dh)","let q=min((cap-se)*.2,-dh)"),
(" for(let i=0;i<N*N;i++)H[i]*=cell\n",""" // talus: slopes steeper than rock can hold slide down, then one light smoothing pass
 for(let it=0;it<9;it++)for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){let o=j*N+i;for(let d of [1,-1,N,-N]){let q=H[o]-H[o+d]-1.55;if(q>0){H[o]-=q*.24;H[o+d]+=q*.24}}}
 {let B=H.slice();for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){let o=j*N+i;H[o]=B[o]*.4+.1*(B[o-1]+B[o+1]+B[o-N]+B[o+N])+.05*(B[o-N-1]+B[o-N+1]+B[o+N-1]+B[o+N+1])}}
 for(let i=0;i<N*N;i++)H[i]*=cell
"""),
("export const ridge=(x,z,o=6)=>{let wx","export const ridge=(x,z,o=5)=>{x*=.66;z*=.66;let wx"),
("let n=(1-abs(2*vnoise(wx*f+i*13.7,wz*f-i*7.3)-1))**2;n*=w;w=cl(n*1.9)","let n=(1-abs(2*vnoise(wx*f+i*13.7,wz*f-i*7.3)-1))**1.6;n*=w;w=cl(.25+n*1.2)"),
("vec3(1.25,.16,.015),vec3(2.6,.85,.08)","vec3(.95,.09,.008),vec3(1.7,.46,.03)"),("vec3(3.4,2.2,.75),smoothstep(.4,.85,k)","vec3(2.3,1.35,.36),smoothstep(.42,.95,k)"),
("k=clamp(d*1.9+.15*(1.-p.y),0.,1.)","k=clamp(d*1.55+.1*(1.-p.y)-.25*(n2-.5),0.,1.)"),
])
s=open('sets.js',encoding='utf-8').read()
i=s.index("export const shelf=("); j=s.index("for(let [x,y,w,n,l] of [[-11"); s=s[:i]+'''let ray=new T.Raycaster
export const shelf=(p,x,y,z,w,n,len=1.5)=>{let m=rock(p,x,y,z,1,shelfM,floor(rand()*30));m.rotation.set(0,rand()*6,0);m.rotation.y=(rand()-.5)*.3;m.scale.set(w*.6,.95+rand()*.3,2.5);m.updateWorldMatrix(true,false)
 for(let i=0;i<n*1.6;i++){let u=(i+.5)/n/1.6*2-1,X=x+u*w*.5,Z=z+1.1+rand()*1.1;ray.set(V(X,y-5,Z),V(0,1,0));let h=ray.intersectObject(m,false)[0];if(!h)continue
  let l=len*(.25+rand()**1.5*1.0)*(1-.5*u*u),r=.15+.12*rand(),o=new T.Mesh(icicleG[i%3],icyM);o.position.copy(h.point).y+=.06;o.scale.set(r*1.6,l,r*1.6);o.rotation.set((rand()-.5)*.05,rand()*6,(rand()-.5)*.05);o.castShadow=true;p.add(o);E(p,icyM,X,h.point.y+.02,Z,r*1.3,.09,r*1.3)}}
'''+s[j:]
s=s.replace("shelf(ledge,x,y,-2.2-y*.02,w,n,l)","shelf(ledge,x,y,-3.1-y*.05,w,n,l)").replace("rock2:'#34313f',warm:'#8b776c',slope:.3,bump:1.3})","rock2:'#34313f',warm:'#8b776c',line:-99,slope:.55,bump:1.3})")
s=s.replace("group(temple,.55,0,0)","group(temple,.25,0,0)").replace("C(altar,0x9c632f,.12,1.0,0,.5,.3,.22,1,.04);fire(altar,.12,1.02,0,1.12,26)","altar.scale.z=.72;C(temple,0x9c632f,.78,1.0,.05,.36,.22,.2,1,.04);fire(temple,.78,1.0,.05,.74,22)").replace("-1.45,.17,.12,1.5,.34,1.7,.02","-1.47,.17,.12,1.5,.34,1.5,.02")
s=s.replace("sun:[-.27,.52,-1],cover:.4","sun:[-.2,.4,-1],cover:.4")
s=s.replace("new T.IcosahedronGeometry(1,2),new T.MeshStandardMaterial({color:0x2f5626,roughness:1}),1500)","rockGeo(5,26,6),surf(0x4a7434,'float f=fb(wP*2.4,px*2.4,4);diffuseColor.rgb*=.35+1.2*f;gN=normalize(n+vec3(f-.5,.3,.5-f)*1.4);'),2600)").replace("i<1500;i++){let z=-60-rand()**1.5*420","i<2600;i++){let z=-58-rand()**1.35*420").replace("o.scale.set(1.6+rand()*2,1.6+rand()*1.4,1.6+rand()*2)","o.scale.set(1.0+rand()*1.3,1.2+rand()*1.3,1.0+rand()*1.3)").replace("massif,ridge,rock,","massif,ridge,rock,rockGeo,")
open('sets.js','w',encoding='utf-8').write(s)
s=open('film.js',encoding='utf-8').read()
i=s.index("  put(boy,-1.42"); j=s.index("  embers.forEach",i)
s=s[:i]+'''  // he takes the boy's wrist and holds the hand above the altar: no arm ever touches the stone
  put(boy,-1.02,.3,two?.5:.72,two?(d<2.8?3:9):7,'idle',.2,.34);put(dad,.38,-.86,two?-.42:-.36,d<1.1?9:0,'idle',.2,0)
  let hx=mix(-.62,-.36,r),hy=mix(1.12,1.5,r)+q*.4,hz=mix(.3,-.08,r);reachW(boy,1,hx,hy,hz,r>.5?0:1);reachW(dad,0,mix(-.1,hx+.03,s((d-.1)*2.4)),mix(1.3,hy-.09,s((d-.1)*2.4)),mix(-.35,hz-.02,s((d-.1)*2.4)),1)
  dad.head.rotation.x+=.24;dad.head.rotation.y-=two?.1:.14;boy.head.rotation.x+=two?-.2*s((d-2.2)*2):-.1;boy.head.rotation.y+=two?-.2*s((d-2.7)*2):.1
'''+s[j:]
s=s.replace("o.position.set(.67+(c-.5)","o.position.set(.78+(c-.5)").replace("key.position.set(.75,2.2,1.3);key.intensity=17","key.position.set(1.0,2.3,1.6);key.intensity=13")
s=s.replace("if(!two)view(-.42,2.0,8.5-.35*d,.02+.05*d,.05);else view(-.95,1.98,5.5-.3*(d-2),.14-.05*(d-2),.03,.1)}","if(!two)view(-.2,1.95,8.3-.35*d,-.06+.04*d,.06);else view(-.42,1.95,5.7-.35*(d-2),-.1+.04*(d-2),.1,.1)}")
s=s.replace("if(i<4)romans","if(i<4)romans").replace("z=rr*cos(a)*.98-.9;punB.set(n++","z=rr*cos(a)*.98-.9;if(z>(l?2.2:5.2))continue;punB.set(n++")
s=s.replace("view(0,1.35,13.6-1.2*q,.1-.12*q,.5)","view(0,1.5,12.8-1.2*q,.1-.12*q,.56)")
open('film.js','w',encoding='utf-8').write(s)
