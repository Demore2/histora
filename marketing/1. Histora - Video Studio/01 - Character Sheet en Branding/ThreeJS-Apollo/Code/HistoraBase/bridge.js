// Bind the kit's JSX groups and post callback to the standalone Three renderer.
const THREE=T,React={createElement(type,props,...children){
if(type==='planeGeometry')return new T.PlaneGeometry(...props.args)
let o=type==='group'?new T.Group():new T.Mesh(children[0],props.material)
for(let [k,v] of Object.entries(props||{}))if(k==='position'||k==='rotation')o[k].set(...v);else o[k]=v
if(o.isGroup)for(let child of children)if(child)o.add(child)
return o}}
let post,targets
const useFrame=f=>post=f,useThree=()=>({size:{width:1080,height:1920}}),useMemo=(fn,deps)=>deps.length===2?(targets??=fn()):fn()
