"""Ondertitel-controle: de woorden die in beeld komen (timing.json, uit de stem-alignment) moeten woord voor woord
overeenkomen met wat whisper in het echte geluid hoort, en op ongeveer dezelfde tijd.
gebruik: whisper_check.py <audio-of-mp4> <timing.json> <uit.json>   exit 0 = ok, 1 = mismatch."""
import json, re, sys
from difflib import SequenceMatcher
from faster_whisper import WhisperModel

audio, timing_f, uit_f = sys.argv[1:4]
GETAL = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million'.split())
MAX_FOUT_WOORDEN, MAX_FOUT_FRACTIE = 3, 0.05
MAX_VERSCHIL_S, MAX_MEDIAAN_S = 0.9, 0.35

def schoon(w):
    return re.sub(r"[^a-z0-9]", "", w.lower().replace("'", "").replace("’", ""))

def tokens(woorden):
    """lijst van (token, index in woorden); getallen (cijfers of uitgeschreven) worden één token '#'."""
    uit = []
    for i, w in enumerate(woorden):
        t = schoon(w)
        t = VARIANT.get(t, t)
        if not t:
            continue
        if t.isdigit() or t in GETAL or re.fullmatch(r"\d+(st|nd|rd|th)", t):
            t = "#"
            if uit and uit[-1][0] == "#":
                continue
        uit.append((t, i))
    return uit

zinnen = json.load(open(timing_f, encoding="utf-8"))
# woorden met een koppelteken ("stone-dragging") horen als twee woorden; Brits/Amerikaans gelijk
script = [(p, w["a"]) for z in zinnen for w in z["woorden"] for p in (w["w"].split("-") if "-" in w["w"].strip("-") else [w["w"]])]
VARIANT = {"ploughs": "plows", "plough": "plow", "ploughed": "plowed", "colour": "color", "grey": "gray"}
model = WhisperModel("small.en", device="cpu", compute_type="int8")
segs, _ = model.transcribe(audio, word_timestamps=True, language="en", condition_on_previous_text=False, beam_size=5)
gehoord = [(w.word.strip(), w.start) for s in segs for w in (s.words or [])]

A = tokens([w for w, _ in script]); B = tokens([w for w, _ in gehoord])

def gelijk(x, y):
    return x == y or (len(x) > 3 and len(y) > 3 and SequenceMatcher(None, x, y).ratio() >= 0.8)

# uitlijnen (Levenshtein over tokens)
n, m = len(A), len(B)
d = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(n + 1): d[i][0] = i
for j in range(m + 1): d[0][j] = j
for i in range(1, n + 1):
    for j in range(1, m + 1):
        d[i][j] = min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (0 if gelijk(A[i-1][0], B[j-1][0]) else 1))
i, j, paren, fouten = n, m, [], []
while i > 0 or j > 0:
    if i > 0 and j > 0 and d[i][j] == d[i-1][j-1] + (0 if gelijk(A[i-1][0], B[j-1][0]) else 1):
        if gelijk(A[i-1][0], B[j-1][0]): paren.append((A[i-1][1], B[j-1][1]))
        else: fouten.append(f"beeld '{script[A[i-1][1]][0]}' @{script[A[i-1][1]][1]:.2f}s  <>  stem '{gehoord[B[j-1][1]][0]}' @{gehoord[B[j-1][1]][1]:.2f}s")
        i -= 1; j -= 1
    elif i > 0 and d[i][j] == d[i-1][j] + 1:
        fouten.append(f"beeld '{script[A[i-1][1]][0]}' @{script[A[i-1][1]][1]:.2f}s  <>  stem: niets gehoord"); i -= 1
    else:
        fouten.append(f"stem '{gehoord[B[j-1][1]][0]}' @{gehoord[B[j-1][1]][1]:.2f}s  <>  beeld: niets"); j -= 1
paren.reverse()
versch = sorted(abs(script[a][1] - gehoord[b][1]) for a, b in paren)
mediaan = versch[len(versch) // 2] if versch else 99
maxv = versch[-1] if versch else 99
slecht_tijd = [f"'{script[a][0]}' beeld {script[a][1]:.2f}s stem {gehoord[b][1]:.2f}s" for a, b in paren if abs(script[a][1] - gehoord[b][1]) > MAX_VERSCHIL_S]
ok_woorden = len(fouten) <= max(MAX_FOUT_WOORDEN, 0) and len(fouten) <= MAX_FOUT_FRACTIE * max(1, n)
ok_tijd = mediaan <= MAX_MEDIAAN_S and not slecht_tijd
ok = ok_woorden and ok_tijd
samenvatting = f"{len(paren)}/{n} woorden gelijk, {len(fouten)} afwijkend, tijdverschil mediaan {mediaan:.2f}s max {maxv:.2f}s"
json.dump({"ok": ok, "samenvatting": samenvatting, "afwijkend": fouten, "tijdVerschil": slecht_tijd, "gehoord": " ".join(w for w, _ in gehoord)}, open(uit_f, "w", encoding="utf-8"), indent=1)
print(("OK  " if ok else "MISLUKT  ") + samenvatting)
for f in fouten + slecht_tijd: print("   -", f)
sys.exit(0 if ok else 1)
