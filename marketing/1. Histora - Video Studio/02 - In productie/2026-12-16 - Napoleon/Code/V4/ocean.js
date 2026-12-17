const oceanTex=new T.DataTexture(new Float32Array(144*144),144,144,T.RedFormat,T.FloatType)
oceanTex.wrapS=oceanTex.wrapT=T.RepeatWrapping
oceanTex.magFilter=oceanTex.minFilter=T.LinearFilter
water.material=new T.ShaderMaterial({uniforms:{center:{value:new T.Vector2()},sunlight:{value:new T.Vector3()},floating:{value:0},t:{value:0},waves:{value:oceanTex},reflection:{value:mirror.texture}},vertexShader:`
uniform sampler2D waves; varying vec3 p;varying vec3 norm;
float h(vec2 u){return texture2D(waves,u/38.+.5/144.).r+.23*texture2D(waves,u.yx/11.).r;}
void main(){
p=position;
vec2 x=vec2(.26,0.);
p.y=h(p.xz);
norm=normalize(vec3(h(p.xz-x)-h(p.xz+x),.52,h(p.xz-x.yx)-h(p.xz+x.yx)));
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:`uniform vec2 center; uniform vec3 sunlight;uniform float floating; uniform float t; uniform sampler2D reflection; varying vec3 p;varying vec3 norm;
void main(){
vec2 u=p.xz-center;
float hull=length(u/vec2(2.44,.75));
if(hull<.64&&floating>.5)discard;
vec3 V=normalize(cameraPosition-p);
float d=length(cameraPosition-p);
vec3 N=normalize(norm+vec3(.07*sin(u.x*14.+sin(u.y*8.)+4.*sin(u.x*2.+t+u.y)+t*2.),0.,.06*sin(u.y*21.+sin(u.x*5.)+5.*sin(u.y*2.+u.x+t)-t*3.))*exp(-d*.034));
vec3 R=reflect(-V,N);
float fres=pow(1.-clamp(dot(N,V),0.,1.),3.);
vec3 sun=normalize(sunlight);
float light=dot(N,sun);
vec3 col=mix(vec3(.016,.11,.21),vec3(.11,.57,.59),smoothstep(-.4,.95,light+p.y*.64));
col+=vec3(.15,.26,.4)*fres;
vec2 uv=gl_FragCoord.xy/vec2(1080.,1920.);
uv.y=1.-uv.y;
vec4 refl=texture2D(reflection,clamp(uv+N.xz*vec2(.12,.32)+p.y*.028,.001,.999));
col=mix(col,pow(max(vec3(.001),refl.rgb),vec3(.454)),refl.a*(.28+.54*fres));
col+=vec3(.3,.48,.6)*pow(max(0.,dot(R,normalize(vec3(-.2,.72,.69)))),34.);float l=max(0.,dot(R,sun));
col+=vec3(1.,.88,.59)*(pow(l,95.)*.67+pow(l,460.));
col*=.49+.51*smoothstep(.72,1.65,hull);
col+=vec3(.26,.55,.57)*smoothstep(.15,.36,p.y)*exp(-abs(hull-1.)*7.);
gl_FragColor=vec4(mix(col,vec3(.76,.83,.88),smoothstep(12.,56.,d)),1.);}`})
