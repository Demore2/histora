 1,6K | 16 s | 0,00 | 0,31 | 0,6 | | |**6,6K** | **25 s** | 0,06 | 0,38 | 0,5 | | **ja (volume, kijktijd)** |3,0K (30 nov) | 21 s | 0,20 | 0,33 | 0,3 | | |# Scorebord trial reels (Instagram)

Plan en drempels: `../trial-reels-plan.md`. Meten 24-48 uur na posten (`/social-stats`). Een trial wint als hij
**alle vier** de drempels haalt: kijktijd ≥ 20 s, delen ≥ 0,5%, opslagen ≥ 0,7%, follows ≥ 2 per 1K weergaven.
Daarna gaat de winnaar als nieuwe reel op het raster.

Hooks: **A** = de vraag opent (standaard), **B** = de top eerst, **C** = een schokdetail eerst.
Sinds 26 nov schrijf je elke opener met de skills `viral-hooks` + `short-form-video`: topic in 1-2 s, je-vorm,
een A-tegen-B-contrast dat een vraag opent. B/C krijgen een eigen eerste zin (`hookTekst`), nooit de zin uit het midden.
Renderen: `node marketing/remotion/scripts/trial-hooks.mjs <id>` → `marketing/remotion/out/trials/<id>/hook-{A,B,C}.mp4`.

| Datum | Persoon | Hook | Opent met | Weergaven | Kijktijd | Delen % | Opslagen % | Follows/1K | "Lijkt op eerder"? | Winnaar |
|---|---|---|---|---|---|---|---|---|---|---|
| (24 nov, controle) | Stalin | A (origineel, raster) | "What if you were Stalin?" | 12,9K | 25 s | 1,27 | 1,26 | 2,6 | – | – |
| 26 nov (live ~22:30) | Stalin | B | "a shoemaker's son. now you command the biggest army on Earth" | 3,1K (27 nov) | | | | | | |
| 26 nov (live ~22:30) | Stalin | B (per ongeluk 2×, was bedoeld als C) | idem | 2,1K (27 nov) | | | | | | |
| (vervallen, te laat) | Stalin | C | "before you ruled the Soviet Union, you planned a bank robbery" | | | | | | | |

**Ruismeting (27 nov):** Stalin B stond per ongeluk twee keer live. Dezelfde video haalde 3,1K en 2,1K, dus ~1,5×
verschil puur door toeval. Een trial "wint" pas bij een duidelijk groter verschil dan dat, of op de percentages
(kijktijd, delen, opslagen) in plaats van op weergaven.
| 27 nov | Baldwin IV | A | "What if you were the Leper King?" | 3,6K (29 nov) | 19 s | 0,76 | 1,07 | 2,8 | | |
| 27 nov | Baldwin IV | B | "You're 16. You have leprosy. 26,000 men are coming for you." | 1,8K | 17 s | 0,46 | 0,57 | 1,1 | | |
| 27 nov | Baldwin IV | C | "You can't feel pain. Sounds like a superpower. It's leprosy." | **51,2K** | **30 s** | 0,28 | 0,53 | 0,9 | | **ja (volume)** |
| 28 nov | Castro | A | "What if you were Fidel Castro?" (49 years) | 2,8K (29 nov) | 22 s | 0,46 | 0,49 | 1,4 | | |
| 28 nov | Castro | B | "You're 32. You started with 82 men. Now you rule Cuba." | 3,1K | 17 s | 0,48 | 0,87 | 1,3 | | gedeeld, geen doorbraak |
| 28 nov | Castro | C | "The CIA planned to kill you with an exploding cigar." (638) | 1,9K | 20 s | 0,11 | 0,85 | 0,5 | | |
| 29 nov | Diana | A | "At 19 you work in a kindergarten. A year later, the whole world watches you marry a prince." | 3,0K (30 nov) | 21 s | 0,20 | 0,33 | 0,3 | | |
| 29 nov | Diana | B | "Everyone is afraid to touch an AIDS patient. You take his hand. No gloves." | **6,6K** | **25 s** | 0,06 | 0,38 | 0,5 | | **ja (volume, kijktijd)** |
| 29 nov | Diana | C | "You're 19. You've met him 13 times. Now he wants you to be the next queen." | 1,6K | 16 s | 0,00 | 0,31 | 0,6 | | |
| 2 dec (live 19:10) | Genghis Khan | A | "You'll build the biggest land empire in history. You're afraid of dogs." | | | | | | | |
| 2 dec (opnieuw ~19:35, eerste poging tegengehouden: omslag gelijk aan A) | Genghis Khan | B | "You can't read or write. You'll rule more land than Rome ever did." | | | | | | | |

## Klaar om te testen

| Persoon | B (top) | C (schok) |
|---|---|---|
| **Baldwin IV (eerste pilot, za 28 nov)** — A = masker te paard, "What if you were the Leper King?" + teller "Dying of leprosy · King at 13" | Saladins leger: "You're 16. You have leprosy. 26,000 men are coming for you." | de knijpende jongens: "You can't feel pain. Sounds like a superpower. It's leprosy." |
| Stalin (remake van de winnaar, 12,9K) | scène 12: "Hitler invades. you win the war" | scène 4: de bankoverval, 40.000 roebel |
| Atatürk | scène 11: "Armies, your first goal is the Mediterranean!" | scène 7: "I don't order you to attack. I order you to die." |

## Wat we per hooktype leren

(na de eerste week invullen: welk type wint het vaakst, en op welke metriek)

## 10 dec (Youp): Phoxy-trench trial 9 dec 20:19: 1.935 views / 28 s / 1 follow vs mensversie 17:01: 1.414 / 27 s / 0 follows.
