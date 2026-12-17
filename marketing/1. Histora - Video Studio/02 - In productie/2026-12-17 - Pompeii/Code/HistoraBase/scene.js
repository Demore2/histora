// Reference cameras in metres. Adapt the sets, colours, costumes and actions to your own period.
function preview(scene,seconds){
 t=seconds
 let u=(t%5)/5,v=ease(u),mode='none',z=0
 if(scene==='faces')return reactions()
 switchSet('road')
 if(scene==='road'){mode='walk';z=.92*t-1.6;view(-.73+u,.97,z+4.9-u,0,1.08,z)}
 if(['coast','deck','island'].includes(scene)){
 t=scene==='island'?47.15+u*2:scene==='deck'?10.2+u*1.4:7.87+u*2.33
 sea(scene==='island'?29:scene==='deck'?5:4,u,v);wind()}
 if(scene==='hall')hall(19,u,v)
 if(scene==='city')land(22,u,v)
 if(scene==='run'){t=44.68+u*1.37;[mode,z]=land(27,u,v)}
 cast(mode,z)
 if(others.sea.visible)mirrorPass()
 renderer.render(world,camera);g=ctx;g.drawImage(renderer.domElement,0,0)
 let vign=g.createRadialGradient(530,870,420,530,870,1160)
 vign.addColorStop(0,'#25182400');vign.addColorStop(1,'#18132994');rect(vign,0,0,1080,1920)
 return out.toDataURL('image/jpeg',.945)
}
