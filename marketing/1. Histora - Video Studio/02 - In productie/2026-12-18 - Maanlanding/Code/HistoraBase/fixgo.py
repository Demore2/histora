from pathlib import Path
p=Path('people.js')
s=p.read_text(encoding="utf8")
Path('people11.js').write_text(s,encoding="utf8")
s=s.replace("l('#163459',19,...path.slice(0,n+2));at(path[n]+375*(1-b),path[n+1]+366*(1-b)","""let lift=E(17.92,18.22)
l('#163459',19,...path.slice(0,Math.min(n+2,78)))
if(n>=80)l('#163459',19,...path.slice(78,n+2))
at(path[n]+375*(1-b)+105*lift,path[n+1]+366*(1-b)-96*lift""")
p.write_text(s,encoding="utf8")

