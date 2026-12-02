# Launch plan, huidige stand, bekende gaten

> Uit de root-CLAUDE.md gehaald op 2026-12-02 (regels 2129-2308), tekst ongewijzigd.

## Launch plan (active work)

**`LAUNCH-PLAN.md` in the repo root is the live plan for shipping v1.0 to Google Play.** Unlike the
historical planning docs listed at the bottom of this file, it *is* current and *is* maintained.
Read it before starting any work on this repo. It is executed one phase at a time, each phase in a
fresh session; the "Voortgang" table and "Handover" section at the top say which phase is next and
what the previous phase left behind. Update both at the end of every phase.

**`FEATURE-STATUS.md` is its companion and is also current**: LAUNCH-PLAN says what is *planned*,
FEATURE-STATUS says what is *true* — a per-feature audit checked against the live database, the
source and the build tooling, recording for each feature what works, what is only wired up, and
what has never actually run. Where the two disagree, FEATURE-STATUS was measured.

## Current state

**`FEATURE-STATUS.md` in the repo root is a full per-feature audit** (19 Aug 2026) checked against
the live Supabase project, the source, and the build tooling — not against these docs. Read it
before trusting any "done" below; it records what each feature's code does, what has actually
*run*, and what is only wired up. The summary:

### ✅ COMPLETE — built, wired, nothing outside the repo needed

Data model, design system, three tabs, era rows on Home, the chapter reader with persisted
per-chapter progress, bundled portraits and chapter scenes, the six block types, motion + haptics,
character unlock + Profiel collection grid, streaks (local dates, expiring, only a finished chapter
counts), full i18n (en/nl/fr/de) with a language picker, theme picker, email preferences, and:

- **Interactive reading** — 5 tables with RLS, the `security definer` RPC `hoofdstuk_interactie`,
  142 seeded rows; quizzes and polls cover **20/20** stories, choice points **18/20**. Choices
  deliberately do not branch, and the copy does not claim they do.
- **Progress screen** — 4 stat cards, 6 era bars, 14 badges, all reading the *correct* stores
  (`telVoltooideHoofdstukken`, `useStreak()`, derived milestone state — not the lagging
  `achievement-store`).
- **Achievements** — `public.achievements` holds 14 rows matching `prestaties.ts` id-for-id,
  modal mounted once in the root layout, share sets the flag only on `gedeeld`/`gekopieerd`, and
  all 14 names exist in **all four** languages.
- **Settings & email** — six sections; reminder/streak/achievements locked "Always on"; email
  defaults are newsletter/new-stories/tips **on**, offers **off**; usage stats always on.
- **Supabase integration** — 17 tables, RLS on every one, 32 policies (zero DELETE policies, by
  design), 5 edge functions ACTIVE, 5 stores in `SYNC_STORES` with NetInfo + foreground triggers.

### ⚠️ PARTIAL — the code is finished, but it cannot run as-is

**"Code complete" is not "working."** These three are fully written and fully non-functional:

- **Firebase Analytics** — all 14 events are wired to real call sites and 3 user properties are
  maintained, but **`google-services.json` is absent**, so the SDK never loads *and*
  `expo prebuild` — hence every EAS build — fails. No data has ever reached the console, and none
  can until that file exists.
- **Push notifications** — both edge functions deployed, schema + `story_catalog` (20) + the
  `push_kandidaten` RPC + the hourly cron job all in place and verified. But `user_devices` is
  **0 rows** and `notifications_sent` is **0 rows**: the FCM half has never delivered once. Three
  things are missing, all outside the code — `google-services.json`, a Firebase service account,
  and the Vault secret `service_role_key` (whose absence is what keeps the armed cron inert).
  The three *local* notifications (daily reminder, streak, milestones) do work.
- **GDPR** — account deletion genuinely deletes (edge function deployed, cascade verified, local
  wipe correct), the data-request mailto is live, and the **privacy policy and terms of service are
  published** at `https://demore2.github.io/histora/` (renamed from `/chronicles/`, which redirects).

### ⏳ IN PROGRESS / NOT STARTED

- **Google Play Billing — WIRED, PRODUCTS PENDING.** RevenueCat (`react-native-purchases`),
  `lib/aankopen.ts`, `use-aankopen.ts`, a real paywall, the `revenuecat-sync` edge function
  (deployed), the migration (applied: the update-policy hole is closed), the webhook (tested,
  200), and the `goog_…` key (`.env.local` + EAS). Remaining: create the subscriptions in the
  Play Console once the 1.1.0 build is uploaded, then the RevenueCat products, entitlement and
  offering. Until that offering exists the limit and the Pro offer stay off by themselves (see
  "Billing via RevenueCat").
- **AdMob — CODE DONE (v1.2), IDS PENDING.** See "Ads — AdMob". Still open: the real app ID and
  unit IDs, and the compliance work (privacy policy, Data Safety, "Contains ads", listing, feature
  graphic).
- **Collections — NOT STARTED.** `collecties.ts` exports `[]`.
- **Rich block types outside the Oudheid (B3b)** — deferred to v1.1. No code is missing; it is
  fact-checked writing.
- **Terms of service** — no document exists.

Known gaps:
- **Collections are empty** (`collecties.ts` exports `[]`) — Home's Storylines row and
  `collectie/[id]` show nothing until it's re-curated.
- **`ashoka-maurya` is English-only** — the twentieth story was autogenerated, so every
  `VertaaldVeld` on it has only an `en` key and `v()` falls back to English in NL/FR/DE. Its
  portrait and its eight scenes exist now; the text is the remaining gap.
- **Only the Oudheid has the rich block types** (`kop`/`weetje`/`sleutelmoment`) — the other five
  eras read as a wall of paragraphs. That's **B3b**, deferred to v1.1: no code is missing (types,
  renderer, validation and word count all handle them), it's genuine fact-checked writing.
  ~~Scene images~~ are done — B2b landed all 152 in Fase 6.5, **31 MB** of `assets/images/scenes/`
  (~205 KB each). That is the single biggest thing in the bundle; if the download size ever needs
  to come down, lower the resolution or `output_quality` in `scripts/generate-scene-images.mjs` and
  regenerate, don't recompress files one by one.
- **Most preference stores still don't sync.** `voortgang-store`, `story-progress-store` and
  `character-unlock-store` do since R8.SYNC-B, and **`notificatie-store` joined them** with the
  push work — the reminder, its time and the two push categories now live in
  `public.notification_preferences` and follow the account to a second device. Still device-local:
  language, theme, the **avatar** (`profile-store`), the **email preferences**
  (`email-voorkeur-store`) — the `profiles` row has `language`/`theme` columns that nothing writes
  yet, and no avatar or email column at all (a photo avatar would also need Storage for the bytes,
  not just a column). ~~The daily story counter~~ (`abonnement-store`) is no longer only local:
  it still lives in AsyncStorage, but the rate limiting mirrors each first open into
  `public.user_daily_reads` and merges the server's list back in before the gate, so two devices
  now share one daily allowance. It is deliberately **not** an eighth `SYNC_STORES` entry — the
  traffic runs one way and what comes back is only a correction to the count.
- ~~Account deletion is a mailto~~ — **it deletes now**, via the `delete-account` edge function
  (see "Account deletion & data requests"). What is still handwork is the **data copy**:
  Instellingen → "Request my data" opens a prefilled mail to `SUPPORT_EMAIL`
  (`businessdemore@gmail.com`), and every such request has to be answered by hand within
  30 days. An export the app builds itself is deliberately not built.
- **Push notifications are built and scheduled; delivery waits on Firebase.** Schema, both edge
  functions (`send-push`, `push-sweep`), the story catalog, the client wrapper, the preferences UI,
  the milestones and the four-language copy are all in place and deployed; `push_kandidaten` is
  verified against real data. `pg_cron`/`pg_net` **are** now enabled and the hourly job
  `push-sweep-elk-uur` exists, deliberately inert until the Vault secret `service_role_key` is
  created. Two things are still missing and both are outside the code: `google-services.json`
  (same blocker as Analytics) and a Firebase **service account** whose three values go into the
  edge functions' secrets. Until then `push.beschikbaar` is false, the two server categories are
  hidden from Settings, and the three local notifications (daily reminder, streak, milestones)
  work. `npm run check:push` reports exactly which of these is still open. Full runbook in
  `supabase/README-push.md`. **Nothing has been tested against a real device** — an emulator
  without Play services never receives FCM, and the milestone strip uses Reanimated, which is
  unreliable on web.
- ~~🚩 `google-services.json` blocks every build~~ — **it no longer blocks the build.** Firebase
  now sits behind **`EXPO_PUBLIC_FIREBASE_ENABLED` in `.env`**, and for the MVP it is `false`. See
  "Firebase switch" below. `google-services.json` is still absent, so Analytics and the FCM half
  of Push still collect nothing — but `expo prebuild` and EAS builds now succeed.
- ~~The privacy policy still describes a device-only app~~ — **rewritten.**
  `docs/privacy-policy.html` now covers the account, the progress sync, poll/choice answers,
  feedback and Firebase Analytics (including the opt-out and the IP-derived approximate location),
  and `docs/README.md` carries the matching Data Safety answers. **The page is published** and
  `PRIVACY_BELEID_URL` points at it. Two things are still open: the live copy is the pre-rebrand
  one until `origin/master` is pushed, and it does not name Supabase's processing region —
  fill that in if you want an explicit EU-transfer clause. Nothing in the code fails when the page
  is wrong, so this only gets caught by reading it.
- **Google Play Billing is a stub** — nothing can actually be bought. `useAbonnement()` now reads
  the server row (`subscription-store`) as well as the local credit; premium is set **by hand in
  Supabase** (`docs/TEST_ACCOUNTS.md`), the `__DEV__` "Simulate Pro" switch is gone and
  `setPremium()` is commented out. **All four monetisation flags are now `false`** —
  `ADS_ENABLED` (`ad-banner.tsx`), `PRO_BANNER_ENABLED` (`pro-access-banner.tsx`), and
  `VERHAAL_LIMIET_ENABLED` + `AD_ONDERBREKING_ENABLED` (`constants/monetisatie.ts`) — so the app
  shows no price, no banner, no daily limit and no interruption. That is the state a production
  AAB has to ship in while Billing is a stub: together those flags showed an offer that cannot be
  completed *and* gated content behind it. Turn them back on only alongside a working purchase.
- **Feedback needs `public.feedback`.** `feedback-modal.tsx` inserts into it, so a fresh Supabase
  project needs that table (see the migration `create_feedback_table`) or the send button fails
  with a policy/relation error. There is now also a trigger on that table
  (`feedback_meldingen_na_insert`) and two edge functions behind it — see "Feedback doorsturen".
  **Both are armed and inert**: the Vault secret `service_role_key` does not exist, so nothing is
  called. Discord needs only that secret; mail also needs `RESEND_API_KEY`. Until then the rows
  still just wait in the dashboard.
- ~~The privacy policy is written but not published~~ — **it is published**, and so are the terms
  of service; `PRIVACY_BELEID_URL` and `VOORWAARDEN_URL` both resolve, so Instellingen shows the
  links. See "Legal & privacy" for the repo rename.
- **All eight store screenshots are stale.** Fase 8 fixed the reader's safe-area inset, the
  "chapters done" counter and the streak, so `phone-3/4/7` show a header that no longer looks
  like that and the excluded Profiel/Voortgang shots are now worth taking. Recapture before the
  production build — see `store/listing.md`.
- **The app is called Histora; three identifiers still say chronicles, on purpose.** They are an
  *identity* rather than a name: `android.package` = `com.chronicles.historyapp` (the Play
  identity — change it and it is a different app, with a different listing and no update path),
  the keystore alias `chronicles` (it lives inside the upload key), and the test-account domain
  `@chronicles.app` (those are logins). The repo and the Pages URLs were renamed to `histora` on
  2026-10-21; the EAS slug stays `chronicles-app` (see below).
  The story text in `oudheid/personen.ts` also still reads "chronicles" in three places — that
  is the English noun in Ashoka’s story, not the brand. Do not "finish the rebrand" by
  touching any of these.
- **`app.json`’s slug stays `chronicles-app`, on purpose.** Expo cannot rename the slug of an
  existing project (only the display name, which is now `histora`), and eas-cli *refuses*
  `build`/`submit`/`project:info` when `app.json`’s slug differs from the project’s. The slug is
  invisible to users. A new project with slug `histora` would mean re-linking the upload key, the
  EAS env vars and the versionCode counter — not worth it for a hidden key.
- **The release pipeline is linked**: the project is `@quinten1234/chronicles-app` (display name `histora`)
  (`extra.eas.projectId` in `app.json`), EAS holds the Android keystore
  (`Build Credentials xHGwqm8DSF`) and the Supabase env vars. What still needs the Play Console —
  developer account, service-account key for `eas submit`, the listing itself — is in
  `store/README.md`. Two keystores exist on EAS: one EAS generated (hex alias) and the **default**
  one, alias `chronicles` — that is the local `chronicles.keystore`, uploaded by hand. It is the
  **upload key**: lose the file and its password and no future build can update the listing, so it
  belongs in a password manager, not only on this machine (`*.keystore` is gitignored on purpose).

Root-level `REFACTOR-PLAN.md`, `subagent-prompts.md`, `AUTONOMOUS-OPS.md`, `INTEGRATION-GUIDE.md`,
`AGENT-ORCHESTRATOR.md`, `R9-*.md`, `prompt.md` are historical planning docs. They describe intent,
not necessarily current behaviour — trust the code over them.
