from pathlib import Path
d=Path('../..')
s=(d/'Shotplan-v1.3.md').read_text(encoding='utf8').replace('Shotplan V1.3','Shotplan V1.4').splitlines()
for j,cam,actor,txt in [(0,'Eagle daalt achter jongen, Aarde links','Jongen bij alarm, blik naar camera','ALARM 1202 / GO OR ABORT?'),(2,'Breed langs consoles naar baanwand','Jongen rechts in de zaal','POWERED DESCENT'),(4,'Laag vanuit het middenpad','Jongen trekt wenkbrauw op','—'),(5,'Over linkerschouder naar wandscherm','Jongen volgt de afdaling','EAGLE'),(10,'POV door raam, vooruit en omlaag','Rotsveld verschijnt tussen de markeringen','27–33'),(12,'POV over kraterrand, korte motortrillingen','Rotsen schuiven onder de cabine','27–33'),(16,'Laag vanaf de bureaurand','Jongen kijkt op','—'),(17,'Over rechterschouder naar baanwand','Jongen volgt de baan','EAGLE'),(18,'Lage draai van 180° langs Eagle','Eagle daalt, stof wijkt radiaal','—'),(20,'Frontaal langs console','Jongen schrikt','—'),(22,'Schuin vanuit de gang','Jongen hoort de oproep','—'),(23,'Midden van de zaal naar headset','Jongen luistert','COMMENT HISTORY')]:
 a=s[4+j].split(' | ');a[2]=cam;a[4]=actor;a[5]=txt;s[4+j]=' | '.join(a)
s[-1]=s[-1].replace('58.04','57.07')
s.append('57.07–58.07 | you finally breathe out. | Wijd maanlandschap met Aarde links | cut | Eagle staat stil | — | onderrand | uitademing')
(d/'Shotplan-v1.4.md').write_text('\n'.join(s),encoding='utf8')

