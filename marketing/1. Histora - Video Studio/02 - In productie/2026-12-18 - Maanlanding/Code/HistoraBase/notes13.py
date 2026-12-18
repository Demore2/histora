from pathlib import Path
d=Path('../..')
s=(d/'Shotplan-v1.2.md').read_text(encoding='utf8').replace('V1.2','V1.3').splitlines()
for j,cam,actor,txt in [(0,'Alarm achter de headset → dichterbij','Jongen grijpt zijn headset, ogen naar camera','GO OR ABORT? / ALARM 1202'),(3,'Lage hoek → recht voor Eagle','Eagle daalt met zichtbare uitlaat','—'),(5,'Console → close-up','Jongen schrikt van overbelasting','—'),(6,'Onderlangs → lander','Deelbaar feit bij dalende Eagle','WORKING MEMORY / 2,048 WORDS'),(7,'Hoog → voorbij krater','Eagle passeert rotsen','—'),(12,'Zijaanzicht → schuine nadering','Eagle kantelt voorbij rotsveld','—'),(13,'Cabine → hand op stuurknuppel','Armstrong stuurt, computer doseert stuwkracht','ARMSTRONG'),(15,'Van onder naar frontaal','Eagle daalt boven de horizon','60 SECONDS'),(18,'Rechts → lager','Eagle nadert oppervlak','—'),(22,'Headset → schrikreactie','Jongen hoort tweede oproep','30 SECONDS'),(32,'Over bureau → papier','Jongen omcirkelt zijn keuze','GO')]:
 a=s[4+j].split(' | ');a[2]=cam;a[4]=actor;a[5]=txt;s[4+j]=' | '.join(a)
for j,sound in enumerate('motor en drukpuls|alarmduo|zaal en headsetklik|radio en motor|zaal|alarm en relais|motor|trilling|potloodkrassen|cockpit|windaccent in montage|lagen bas en ruis|motor en schakelaar|hendel|alarm|radio en motor|puls|hartslag|motor|cockpit|relais|stof en motor|radio|zaal|motor|trilling|radio|contacttoon|stof|motor valt weg|radiokraak|akkoord|omcirkelen en adem'.split('|')):
 s[4+j]=s[4+j].rsplit(' | ',1)[0]+' | '+sound
(d/'Shotplan-v1.3.md').write_text('\n'.join(s),encoding='utf8')

