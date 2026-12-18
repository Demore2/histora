M.position.set(1.8,0,-11);M.rotation.y=-.74
M.scale.setScalar(.91);jet.visible=false;fire.intensity=0;probes.forEach(m=>m.visible=false)
S.children.filter(m=>m.isSprite).forEach(m=>m.visible=false)
R.shadowMap.type=T.PCFSoftShadowMap
sun.position.set(-12,10,7);sun.intensity=3.45;sun.shadow.normalBias=.004;sun.shadow.bias=-.00009
Object.assign(sun.shadow.camera,{left:-7,right:7,bottom:-8,top:8});sun.shadow.camera.updateProjectionMatrix()
let key=new T.PointLight('#ffe3d4',2.2,4);key.position.set(.56,2.52,1.3);S.add(key)
let halo=new T.DirectionalLight('#acdfff',2.3);halo.position.set(1,1,-1.7);S.add(halo)
const navy='#202b40',trim='#445472',cream='#edeae3',orange='#ff691d',skin='#f2b48a',hair='#48241d',rust='#7b3b22',blue='#2468a2'
function group(P,x=0,y=0,z=0){let a=new T.Group();a.position.set(x,y,z);P.add(a);return a}
let sphere=new T.SphereGeometry(1,44,32)
function egg(P,c,x,y,z,w,h=w,d=w){let m=mesh(P,sphere,c,x,y,z);m.scale.set(w,h,d);return m}
function hoop(P,c,y,r,h){return tube(P,c,0,y,0,r,r,h,48)}
function curve(P,c,r,...v){let path=new T.CatmullRomCurve3(v.map(a=>new T.Vector3(...a)));return mesh(P,new T.TubeGeometry(path,24,r,10,false),c,0,0,0)}
function cushion(P,c,x,y,z,w,h,d,r){
let shape=new T.Shape(),a=w/2,b=h/2
shape.moveTo(-a+r,-b);shape.lineTo(a-r,-b);shape.quadraticCurveTo(a,-b,a,-b+r);shape.lineTo(a,b-r);shape.quadraticCurveTo(a,b,a-r,b);shape.lineTo(-a+r,b);shape.quadraticCurveTo(-a,b,-a,b-r);shape.lineTo(-a,-b+r);shape.quadraticCurveTo(-a,-b,-a+r,-b)
return mesh(P,new T.ExtrudeGeometry(shape,{depth:d,bevelSize:r*.34,bevelThickness:r*.43,bevelSegments:4}),c,x,y,z-d/2)}
let root=group(S),torso=group(root,0,.8),neck=group(torso,0,.69),face=group(neck,0,.445)
egg(torso,cream,0,.31,0,.387,.5,.268)
egg(torso,'#d0d5df',0,.01,0,.361,.21,.24)
cushion(torso,cream,0,.396,-.308,.724,.93,.32,.11)
cushion(torso,trim,0,.42,-.49,.62,.7,.045,.045)
for(let i=0;i<9;i++)box(torso,navy,0,.27+i*.041,-.519,.47,.018,.02)
cushion(torso,navy,0,.36,.25,.49,.35,.086,.04)
cushion(torso,'#9bafbf',0,.369,.305,.44,.292,.034,.027)
cushion(torso,navy,0,.396,.337,.378,.155,.018,.017)
for(let i=0;i<8;i++)box(torso,glow(i<6?'#a1f9f2':'#ff8541'),-.149+i*.042,.395,.351,.023,.058,.006)
for(let i=-1;i<=1;i++)egg(torso,i===0?orange:navy,i*.125,.266,.343,.035,.035,.021)
for(let [y,r,c,h] of [[.64,.35,trim,.08],[.699,.395,orange,.073],[.754,.418,navy,.049],[.794,.439,al,.045]])hoop(torso,c,y,r,h)
let eyes=[],brows=[],arms=[],legs=[]
for(let i of [-1,1]){
let thigh=group(root,i*.18,.79),shin=group(thigh,0,-.353),boot=group(shin,0,-.335)
egg(thigh,cream,0,-.151,0,.172,.25,.18)
for(let j=0;j<5;j++)hoop(thigh,j===2?trim:'#bfc5cf',-.266-.023*j,.149,.021)
egg(shin,cream,0,-.143,0,.151,.22,.155)
cushion(shin,al,0,-.025,.141,.201,.167,.05,.024)
hoop(shin,orange,-.231,.149,.044)
cushion(boot,navy,0,-.041,.051,.302,.096,.433,.041)
cushion(boot,'#8796aa',0,.023,.051,.291,.104,.41,.048)
egg(boot,cream,0,.059,.046,.16,.135,.219)
for(let j=0;j<4;j++)box(boot,trim,0,-.094,-.107+.105*j,.292,.014,.046)
legs.push({i,thigh,shin,boot})
let shoulder=group(torso,i*.365,.522),elbow=group(shoulder,0,-.329),hand=group(elbow,0,-.317)
egg(shoulder,cream,0,-.128,0,.17,.247,.17)
hoop(shoulder,orange,-.149,.172,.062)
for(let k=0;k<4;k++)hoop(shoulder,trim,-.278-.022*k,.135,.021)
egg(elbow,cream,0,-.14,0,.142,.209,.144)
hoop(elbow,navy,-.272,.133,.066);hoop(elbow,orange,-.239,.138,.027)
egg(hand,cream,0,-.08,0,.12,.136,.084)
for(let j=-1.5;j<2;j++)egg(hand,cream,j*.054,-.171,0,.034,.094-Math.abs(j)*.013,.051)
egg(hand,cream,-i*.104,-.055,.052,.054,.096,.047).rotation.z=-i*.5
arms.push({i,shoulder,elbow,hand})
curve(torso,trim,.034,[i*.16,.083,.237],[i*.326,-.023,.211],[i*.43,.105,-.051],[i*.35,.27,-.32])
egg(torso,blue,i*.16,.085,.245,.068,.068,.044)
egg(torso,al,i*.16,.085,.285,.042,.042,.019)
}
let shell=mesh(neck,new T.SphereGeometry(.63,64,48,0,PI*2,0,1.32),cream,0,.43,-.009);shell.rotation.x=-PI/2;shell.material.side=T.DoubleSide
let lining=egg(neck,navy,0,.42,-.173,.57,.566,.414)
for(let i of [-1,1]){
for(let [x,c,r] of [[.537,navy,.221],[.586,orange,.188],[.625,cream,.165],[.673,trim,.107]])egg(neck,c,x*i,.443,0,.044,r,r)
}
egg(face,skin,0,-.008,0,.459,.465,.445)
egg(face,skin,0,-.09,.427,.042,.034,.038)
egg(face,hair,0,.126,-.094,.483,.422,.426)
function lock(c,pts,w){
let path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),geom=new T.TubeGeometry(path,32,w,18,false),pos=geom.attributes.position
for(let i=0;i<pos.count;i++){let f=Math.floor(i/19)/32,center=path.getPointAt(f),a=new T.Vector3().fromBufferAttribute(pos,i).sub(center).multiplyScalar(.1+.91*Math.pow(sin(PI*(f*.71+.29)),.74));a.add(center);pos.setXYZ(i,a.x,a.y,a.z)}
geom.computeVertexNormals();mesh(face,geom,c,0,0,0)}
lock(hair,[[.28,.315,.093],[.12,.385,.25],[-.16,.33,.32],[-.43,.17,.19]],.145)
lock('#592b1d',[[.23,.331,.154],[.037,.419,.233],[-.19,.408,.206],[-.35,.482,.119]],.128)
lock('#67301d',[[.03,.389,.262],[-.105,.344,.369],[-.274,.294,.307],[-.389,.232,.264]],.08)
lock(hair,[[.11,.38,.16],[.284,.322,.232],[.4,.202,.17],[.433,.064,.13]],.107)
lock(rust,[[.114,.43,.324],[-.045,.427,.348],[-.21,.38,.353]],.024)
for(let i of [-1,1]){
egg(face,hair,.409*i,.128,.09,.062,.157,.132).rotation.z=i*.22
let eye=group(face,i*.165,-.012,.375);eye.rotation.y=i*.32
egg(eye,'#fff6ed',0,0,0,.116,.135,.066)
let pupil=group(eye,0,0,.054)
egg(pupil,'#53311f',0,0,0,.066,.089,.027)
egg(pupil,'#191626',0,0,.012,.048,.067,.024)
egg(pupil,glow('#ffffff'),-.02,.031,.034,.016)
egg(pupil,glow('#fff7e2'),.023,-.023,.034,.007)
eyes.push({i,eye,pupil})
let brow=group(face,i*.174,.161,.368);brow.rotation.y=i*.37
curve(brow,hair,.017,[-.095,0,0],[0,.029,.012],[.095,.015*i,0]);brows.push({i,brow})
for(let [x,y,r] of [[.223,-.153,.011],[.267,-.135,.013],[.302,-.162,.011],[.252,-.184,.009],[.331,-.112,.009]]){
let z=.445*Math.sqrt(1-(x/.459)**2-((y+.008)/.465)**2);egg(face,'#ac5934',i*x,y,z-.002,r,r,.006)}}
let mouth=group(face,0,-.207,.398),lip=egg(mouth,'#52231f',0,0,0,.058,.041,.013)
let smile=curve(mouth,'#662c24',.011,[-.101,.023,-.006],[-.048,-.008,-.002],[0,-.013,-.002],[.058,-.004,0],[.101,.031,-.003])
let visor=egg(neck,new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec3 n; varying vec3 v;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n;varying vec3 v; void main(){vec3 N=normalize(n);float f=pow(1.-max(0.,dot(N,normalize(v))),3.);float k=pow(max(0.,dot(N,normalize(vec3(-.6,.68,.44)))),65.);gl_FragColor=vec4(vec3(.67,.84,1.)+.3*k,.023+.65*f+.58*k);}'}),0,.43,0,.645)
visor.castShadow=false;visor.renderOrder=10
for(let side of [-1,1]){
let lid=curve(face,hair,.009,[side*.071,.015,.424],[side*.114,.096,.422],[side*.198,.123,.383],[side*.263,.058,.347]);eyes.find(e=>e.i===side).lid=lid
}
let ao=canvas(128,128),ac=ao.getContext("2d"),ag=ac.createRadialGradient(64,64,0,64,64,63);ag.addColorStop(0,"#171328aa");ag.addColorStop(1,"#17132800");ac.fillStyle=ag;ac.fillRect(0,0,128,128);let shade=mesh(S,new T.PlaneGeometry(1.25,1.02),new T.MeshBasicMaterial({map:new T.CanvasTexture(ao),transparent:true,depthWrite:false}),0,.003,0);shade.rotation.x=-PI/2;shade.castShadow=false;let field=new T.Group();S.add(field)
for(let i=0;i<72;i++){let m=mesh(field,stone,'#aca49d',0,0,0);m.scale.setScalar(.004+.012*rand())}
function shot(i){
t=i/30;g=ctx
let rise=E(1.45,1.84)-E(1.84,2.23),landed=E(3.66,3.98)-E(3.98,4.65),b=rise+landed
let f=Math.min(1,Math.max(0,(t-2.23)/1.43)),jump=1.65*f*(1-f),wave=E(6.45,7.36)-E(8.76,9.52)
shade.material.opacity=1-2*jump;let knee=.14+.55*b+.39*jump
root.position.y=jump+.688*cos(knee)-.79+.101
torso.rotation.x=.21*b+.025*sin(3*t);torso.rotation.z=-.055*wave
face.rotation.y=-.275+.365*E(.2,1.48)+.22*E(1.6,2.9)-.535*E(5.15,6.6)+.202*E(7.5,9.97)
face.rotation.x=-.035+.22*rise-.18*jump+.23*landed+.19*E(4.5,5.2)-.08*wave-.15*E(8.7,9.7)+.045*sin(t*4)
neck.rotation.y=face.rotation.y*.39
for(let {i,thigh,shin,boot} of legs){thigh.rotation.x=-knee+i*.32*jump;shin.rotation.x=2*knee;boot.rotation.x=-knee+.39*jump}
for(let {i,shoulder,elbow,hand} of arms){
let a=i===1?wave:0
shoulder.rotation.z=i*(.22+.118*b+1.6*jump+1.37*a)
shoulder.rotation.x=.38*rise-.13-.82*jump-.13*a
elbow.rotation.x=-.2-.19*landed;elbow.rotation.z=i*(.1+1.15*a+.26*a*sin(10*t))
hand.rotation.z=i*.25*a*sin(10*t);hand.rotation.y=a*.45}
for(let {i,eye,pupil,lid} of eyes){
eye.scale.y=1-.96*Math.max(...[1.68,3.98,6.12,8.77].map(a=>Math.exp(-((t-a)**2)/.0026)))
lid.visible=eye.scale.y>.9;pupil.position.x=.022*sin(t*2)-.013*i;pupil.position.y=.019*(1-E(1.2,1.6))-.012*b}
for(let {i,brow} of brows){brow.rotation.z=i*(.18*b-.13+.12*sin(2*t));brow.position.y=.161+.019*sin(t*2.35+i)+.021*jump}
lip.visible=t<4.2;smile.visible=!lip.visible;lip.scale.y=.024+.036*jump+.023*E(0,.64)
field.children.forEach((m,k)=>{let u=(t-3.66)/(.39+(k%7)*.078);m.visible=u>0&&u<1;m.position.set((k%2?1:-1)*.18+u*.82*cos(k*8),.64*u*(1-u),.07+u*.81*sin(k*8))})
let z=2.98+2.55*E(.56,2.36)-1.05*E(5.73,7.32)-1.51*E(8.47,9.97)
let angle=-.475+2.385*E(.22,4.83)-2.28*E(4.83,7.48)+.38*E(7.5,10)
let target=1.936-.65*E(.53,2.29)+.6*jump+.19*E(5.84,7.3)+.45*E(8.45,9.94)
let yy=1.97-.99*E(.35,2.48)+.84*E(3,5.91)+.17*E(8.6,10)
C.position.set(z*sin(angle),yy,z*cos(angle));C.lookAt(0,target,0)
sky14(99,t,0,yy,z,0,target,0)
let earthX=861+1980*(angle+.39)
g.drawImage(earthCanvas,earthX-99,256+(target-yy)*200,198,198)
R.render(S,C);g.drawImage(R.domElement,0,0)
let vg=g.createRadialGradient(540,950,310,540,970,1160);vg.addColorStop(0,'#1c173000');vg.addColorStop(1,'#0e0e2959');rect(vg,0,0,1080,1920)
return out.toDataURL('image/jpeg',.97)}



