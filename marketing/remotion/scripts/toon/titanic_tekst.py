"""Titanic-set (14 dec 2026): scripttekst voor alle varianten. Opening = z1+z2 (A, B of C), romp z3..z14 gedeeld."""
OPEN = {
 'A': ["You're the lookout on the Titanic, and you have no binoculars.",
       "You're Frederick Fleet, high above the deck."],
 'B': ["One small key never sailed with the Titanic.",
       "That night, you're lookout Frederick Fleet, staring into the dark with bare eyes."],
 'C': ["An iceberg is dead ahead, and you're the lookout. Ring the bell.",
       "Why so late? Rewind. You're Frederick Fleet, high above the deck."],
}
ROMP = [
 "No moon, no wind, a sea as flat as glass.",
 "Normally, waves breaking on an iceberg show white foam. Tonight, nothing.",
 "All day, radio messages warned of ice ahead. Yet the ship keeps its speed.",
 "At twenty to midnight, a dark shape rises. You ring the bell three times: \"Iceberg, right ahead!\"",
 "About half a minute later, the hull scrapes along the ice.",
 "So why were your hands empty?",
 "The story goes: the binoculars were locked in a cabinet, and the key went with Officer David Blair, dropped from the crew just before sailing.",
 "Afterwards, a senator asks how much sooner you'd have seen it with binoculars.",
 "Your answer: \"Enough to get out of the way.\"",
 "But were they really in that cabinet? Would they have saved her? Nobody can prove it.",
 "One small key, or just a very dark night? Tell me below.",
 "Comment HISTORY, and I'll send you the full story.",
]
PAUZE = {8: 0.3, 11: 0.5, 12: 0.4}   # pauzeVoor per zin-nummer (z8 = "So why...", z11 = "But were they...")
def zinnen(opening):
    t = OPEN[opening] + ROMP
    return [dict(id=f'z{i}', tekst=s, **({'pauzeVoor': PAUZE[i]} if i in PAUZE else {})) for i, s in enumerate(t, 1)]
if __name__ == '__main__':
    for o in 'ABC':
        z = zinnen(o); w = sum(len(x['tekst'].split()) for x in z); print(o, len(z), 'zinnen', w, 'woorden')
