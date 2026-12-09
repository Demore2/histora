"""Contactsheet: per shot één beeld (40% in de shot) met nummer, tijd en de woorden die dan in beeld staan.
gebruik: overzicht.py <video.mp4> <plan.json> <timing.json> <uit.png>"""
import json, subprocess, sys, tempfile, os
from PIL import Image, ImageDraw, ImageFont

video, plan_f, timing_f, uit = sys.argv[1:5]
plan = json.load(open(plan_f, encoding="utf-8")); zinnen = json.load(open(timing_f, encoding="utf-8"))
woorden = [w for z in zinnen for w in z["woorden"]]
FPS = 30; TW, TH, KOL = 252, 448, 6
try: font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 17); klein = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 15)
except Exception: font = klein = ImageFont.load_default()
shots = plan["shots"]; rijen = (len(shots) + KOL - 1) // KOL; LH = 96
img = Image.new("RGB", (KOL * (TW + 8) + 8, rijen * (TH + LH + 8) + 8), (30, 24, 20)); d = ImageDraw.Draw(img)
tmp = tempfile.mkdtemp()
for k, s in enumerate(shots):
    t = (s["van"] + s["dur"] * 0.4) / FPS; f = os.path.join(tmp, f"{k}.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", video, "-frames:v", "1", "-vf", f"scale={TW}:{TH}", f], check=True)
    x = 8 + (k % KOL) * (TW + 8); y = 8 + (k // KOL) * (TH + LH + 8)
    img.paste(Image.open(f), (x, y))
    a, b = s["van"] / FPS, (s["van"] + s["dur"]) / FPS
    tekst = " ".join(w["w"] for w in woorden if a - 0.05 <= w["a"] < b)
    d.text((x, y + TH + 4), f"{k+1:02d} {s['id']}  {a:.1f}-{b:.1f}s", fill=(255, 208, 68), font=font)
    regel, regels = "", []
    for w in tekst.split():
        if d.textlength(regel + " " + w, font=klein) > TW: regels.append(regel); regel = w
        else: regel = (regel + " " + w).strip()
    regels.append(regel)
    for i, r in enumerate(regels[:4]): d.text((x, y + TH + 26 + i * 17), r, fill=(255, 255, 255), font=klein)
img.save(uit)
