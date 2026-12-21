from pathlib import Path
s=Path('hud21.cjs').read_text()
s=s[:s.index('${[')]+"""
@font-face{font-family:Montserrat;font-weight:100 900;src:url(Montserrat.ttf)}
body{margin:0;color:white;font:700 24px Montserrat;font-synthesis:none}
#top{position:absolute;top:210px;left:74px}
#key,#val,#mark,#sub span{-webkit-text-stroke:8px #1C1A16;paint-order:stroke fill}
#key,#mark{-webkit-text-stroke-width:5px}
#key{font-size:26px;letter-spacing:3px;text-transform:uppercase}
#val{width:max-content;margin-top:4px;line-height:1.04;font-size:84px;font-weight:800;letter-spacing:-2px}
#pill{background:#EE7A3E;border-radius:999px;color:#1C1A16;display:inline-block;margin-top:10px;padding:5px 16px 6px;font-size:25px}
#pill:empty{display:none}
#mark{position:absolute;right:160px;top:214px;opacity:.8}
#sub{position:absolute;left:48px;right:104px;top:1330px;text-align:center;font-size:58px;font-weight:800;line-height:1.2;letter-spacing:-1px;white-space:nowrap}
"""+s[s.index('</style>'):]
for a,b in [('v21/','v11/'),('hud21','hud11'),('[400,500]','[700,800]'),("['normal','italic']","['normal']"),('EB Garamond','Montserrat'),('104px','84px'),('104*640','84*640'),('59px','52px'),('64px','58px'),('#F4B860','#EE7A3E'),('>850','>928'),('Genghis Khan','Dracula'),('Köyiten Börte','Târgoviște'),('your father is *murdered','your father is|*murdered'),('you ask them to *dinner','you ask them|to *dinner'),('a writer borrows|your *name','a writer borrows|your *name')]:s=s.replace(a,b)
s=s.replace("if(e('sub').scrollWidth", "console.log(n,e('val').offsetWidth,e('sub').scrollWidth);if(e('sub').scrollWidth")
Path('hud11.cjs').write_text(s)
