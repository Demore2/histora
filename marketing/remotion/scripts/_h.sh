S="G:/dev-temp/claude/s/952567885798/scratchpad"
cd "/g/History App/marketing/remotion" && node scripts/_hoeden.mjs "$S/hoeden.html" && "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless --disable-gpu --screenshot="$S/$1.png" --window-size=1920,1000 "file:///$S/hoeden.html" 2>&1 | tail -1
