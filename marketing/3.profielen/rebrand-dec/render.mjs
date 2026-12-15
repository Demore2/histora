// node render.mjs  -> profielfoto-*.png (1080) en yt-banner.png (2560x1440)
import {execFileSync} from 'node:child_process';import {pathToFileURL} from 'node:url';import path from 'node:path'
const hier=import.meta.dirname,url=pathToFileURL(path.join(hier,'beeld.html')).href
for(const [f,q,w,h] of [['profielfoto-oranje','s=foto&bg=%23FF9A3D',1080,1080],['profielfoto-creme','s=foto&bg=%23F7E7C6',1080,1080],['profielfoto-blauw','s=foto&bg=%2379C7D6',1080,1080],['yt-banner','s=banner',2560,1440],['highlight-app','h=1&s=app',1080,1920],['highlight-legends','h=1&s=legends',1080,1920],['highlight-next','h=1&s=next',1080,1920]])
  execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--hide-scrollbars','--force-device-scale-factor=1','--allow-file-access-from-files','--virtual-time-budget=4000',`--window-size=${w},${h}`,`--screenshot=${path.join(hier,f+'.png')}`,(q.startsWith('h=')?url.replace('beeld.html','highlight.html'):url)+'?'+q],{stdio:'ignore'})
