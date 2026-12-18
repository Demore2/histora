const fs=require('fs'),[duration,gaps,rate]=require('./time.json')
const src=fs.readFileSync('edit.js','utf8').split('let dust')[0]
const [caps,cuts]=Function(src+';return [caps,cuts]')()
function sec(q){return Math.min(duration,(q-gaps.reduce((s,[a,b])=>s+Math.max(0,Math.min(q,b)-a),0))/rate)}
const items=`Eagle nadert|Schuin voor → dichterbij|GO OR ABORT?|motief
Eerste alarm|Paneel → code|1202|signaal
Tijdreiziger luistert|Zaal → headset|GUIDANCE|puls
Code in Houston|Console → cijfers|1202|twee piepjes
Jongen kijkt opzij|Close → opgetrokken wenkbrauw|Great. A number.|stil accent
Computer overbelast|Paneel → waarschuwing|OVERLOAD|puls
Taken vallen weg|Printplaat → actieve lijnen|GUIDANCE|lage toon
Eagle vliegt verder|Hoog → achtervolging|—|motief
Jongen schrijft|Papier → potloodpunt|GO|potlood
Tweede haak · Armstrong focust|Cockpit → ogen|ARMSTRONG|rumoer
Landingspunt|Raam → terrein|LPD|puls
Rotsen onthuld|Langs krater → laag|—|ruis
Armstrong stuurt|Zijwaarts → voorbij rotsen|—|motief
Computer regelt gas|Detail → meter|THROTTLE|klik
Brandstofwaarschuwing|Paneel → rood|DES QTY|signaal
Houston roept|Radio → golfvorm|CAPCOM|toon
Jongen twijfelt|Reactie → ogen|—|puls
Jongen rekent|Bureau → blik omlaag|BINGO|lage toon
Deelbaar feit · marge|Eagle rechts → frontaal|—|puls
Armstrong beslist|Cockpit → gespannen gezicht|—|puls
Jongen schrikt|Console → gezicht|ABORT|puls
Stof|Onder motor → opzij|—|ruis
Tweede oproep Houston|Radio → luidspreker|CAPCOM|toon
CTA · jongen wacht|Zaal → ogen|COMMENT HISTORY|puls
CTA · Eagle daalt|Links → dichterbij|COMMENT HISTORY|motief
Sonde nadert|Voet → bodem|—|puls
Aldrin kijkt|Cockpit → gezicht|ALDRIN|stilte
Contactlamp|Paneel → blauw|CONTACT|toon
Sonde raakt grond|Laag → voet|—|rust
Eagle zakt neer|Laag → frontaal|—|contact
Armstrong glimlacht|Raam → gezicht|ARMSTRONG|radio
Eagle staat stil|Front → omhoog|—|akkoord
Jongen ademt uit|Gesloten ogen → glimlach|GUIDANCE|uitklank`.split('\n')
let md='# Shotplan V1 · Instagram · seconden na montage\n\nTijd | Tekst | Camera begin → eind | Overgang | Personage en uitdrukking | Grap of bord in beeld | Ondertitelrisico | Geluid\n---|---|---|---|---|---|---|---\n'
items.forEach((v,i)=>{let [a,b,c,d]=v.split('|');md+=[sec(cuts[i]).toFixed(2)+'–'+sec(cuts[i+1]).toFixed(2),caps.filter(([t])=>t<cuts[i+1]&&(caps[caps.findIndex(x=>x[0]===t)+1]?.[0]??67)>cuts[i]).map(e=>e[1]).join(' '),b,i?'cut':'direct',a,c,c==='—'?'onderrand':'vrij van bord',d].join(' | ')+'\n'})
fs.writeFileSync('../../Shotplan-v1.md',md)
fs.writeFileSync('../../QA/cuts.json',JSON.stringify(cuts.map(x=>Math.round(sec(x)*30))))
console.log(duration,cuts.map((a,i)=>sec(a)-sec(cuts[i-1]||0)).sort((a,b)=>b-a)[0],sec(21.64),sec(47.74),sec(51.36))

