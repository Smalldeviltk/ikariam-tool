# Session handover — open items

Written for whoever picks this branch up next. It lists **only what is still open**: what waits on the game, on a decision from the user, the known defects not fixed, the missing tests, the assumptions never measured, and what has never been tried on the game.

This file's own sections are lettered (A–H). **Every bare "§N" in it is a section of the backup below**; "plan §…" is `improvement-plan.md`.

Last updated: 02/12/2026.

**Where everything else went.** The previous handover (§0–§43: measured facts about the live game, decisions already made, environment traps, and the round-by-round history up to 29/11) is kept unchanged in [backup/session-handover.md](backup/session-handover.md) — a byte-identical copy of the 29/11 version (md5 `d058c181b2a74b04d90d377b7a76ac45`). **Every "handover §N" cited below, and in `README.md`, `project-summary.md`, `docs/prompts/review-source-workflow.md` and `improvement-plan.md`, refers to that copy.** Read its §2 (measured facts), §4 (environment traps) and §5 (decisions — do not relitigate) before touching the game layer. [improvement-plan.md](improvement-plan.md) (Vietnamese) is unchanged and is still the round-by-round record.

**The user asks for commits and pushes explicitly, one turn at a time.** Do not commit or push on your own initiative; a past approval does not cover the next.

---

## A. State of the tree (measured 02/12)

| | |
| --- | --- |
| Git | After `git fetch` (02/12, 17:3x): `origin/refactor` = `HEAD` = `f392371`, `0 0` — **the user pushed at 17:29:43** (the remote ref's reflog: "update by push"): plan §2.BA is `52c188f` (code and tests) and `f392371` (its write-up). Nothing uncommitted but this update. Before that: the user pushed `998410f` at 17:18:10, and a push from this session at 17:23 found everything up to date. At the end of the day before those pushes: plan §2.AX (`47e6bdb` code and tests, `3a9e170` write-up), plan §2.AY (`bb3a902`, the Vite config imports: `build/vite.send-resources.ts`, `build/vite.empire-overview.ts`, `build/shared.ts`, `tsconfig.json`), plan §2.AZ (`f9e9773`: 13 files in `src` — 7 code, 6 tests — and a comment line in `tools/wine-transport.js`) and the write-up of the last two (`39789eb`), all committed at the user's request. Nothing else uncommitted but this update. Earlier the same day: the remote ref's reflog shows `21031c9` pushed 13:33 and `4f2f50e` 12:30, both outside this session. On top of the 02/12 rounds (plan §2.AU–§2.AW: `c562bf9` code and tests, `4f2f50e` write-up) are `8f77ef2` (prettier on seven files), `e8e86d8` (docs) and the user's `21031c9` (`chore: upd package` — `happy-dom` 21, `jquery` 4). Plan §2.AX was then 23 uncommitted files (`package.json` and its lock with `jquery` back at 2.2.4, `build/build-extension.mjs`, 18 in `src`, `tools/wine-transport.js` and the new `tools/wine-transport.test.ts`), now `47e6bdb`. History: §43 is `a796cf0` (code, 29/11 17:31) and `df023e0` (docs). Committed 01/12 at the user's request: `c346fe6` (the full handover moved to `docs/backup/`, this file as open items) and `b7966e5` (one line per paragraph in the docs, status brought to 01/12) — pushed 01/12 15:09 outside this session (the remote ref's reflog: "update by push"). The 01/12 test round (plan §2.AT — eight coverage gaps, 1197 → 1225 tests) is `8cde7d2` and its write-up `5b810c2`, both pushed outside this session (after `git fetch` on 02/12: `origin/refactor` = `HEAD` = `5b810c2`, `0 0`). The 02/12 round of seven known defects (plan §2.AU) and the follow-ups the same day (`logInfo`, IkaLogs, the two unread keys — plan §2.AV; the result kept across reloads, the drops with the storage full, `add-script.ts` deleted — plan §2.AW) are `c562bf9` and `4f2f50e`, pushed (above). |
| Stale lines in the old documents | Corrected 01/12 in `improvement-plan.md` (header, a Git (01/12) line, §2.AS, the order in §5), `project-summary.md` (dates, §2.AS, tests, `dist/`, git) and `README.md` (§2.AS, the handover's new role); the plan's §2.AS lines keep their old wording with a "lúc viết chưa commit; sau đó …" note, as the documents do; the header date, the summary's Status and the §5 order row were rewritten. **The backup is left unchanged on purpose** — its §0, §1 and §43 still say §43 is not committed and `dist/` is the 25/11 build. |
| `dist/` | **Rebuilt 02/12 at 17:15:05 outside this session: it holds plan §2.AY and §2.AZ, not §2.BA's toast fit** (grepped userscript / extension: `kept from before the` 1 / 1, `bugReportToast` 0 / 0; a scratchpad build from `f392371` differs from the Send Resources userscript only by that function, and its Empire Overview userscript is byte-identical). Sizes 285,395 (Send Resources), 502,799 (Empire Overview), extension pages 286,516 / 503,534. **This is the `dist/` to install**, or rebuild for the toast fit; not tried on the game. Before that: rebuilt 02/12 at 14:16:15, and again at 14:32:11–14:32:12, outside this session (`npm run build`; the user pasted the 14:16 output): **it holds plan §2.AX** (grepped userscript / extension: `ikaWalkScan` 1 / 1, `ikaWineAtSea` 2 / 2, `No figure for this town` 1 / 1; Empire Overview `_measured` 2 / 2). The 14:32 userscripts are byte-identical (`cmp`) to the ones built in the scratchpad with Vite's native config loader after plan §2.AY; sizes 280,889 (Send Resources), 502,799 (Empire Overview), extension pages 282,010 / 503,534. **This is the `dist/` to install**; not tried on the game. Before that: rebuilt 02/12 at 12:50:58–12:51:06 outside this session (extension 12:50:58, userscripts 12:51:02 / 12:51:06), after `c562bf9` (12:30): **it holds plan §2.AU–§2.AW, not §2.AX** (grepped userscript / extension: `ikaUnrecordedTaskResults` 1 / 1, `Log line not stored` 1 / 1, `forgetUnreadKeys` 2 / 2; `ikaWalkScan` and `ikaWineAtSea` 0 / 0; Empire Overview: `ikalogs.ru/js` 0 / 0, `_measured` 0). Not compared byte for byte with a fresh build. Before that: rebuilt **01/12** outside this session (extension 14:15:48, userscripts 15:08:40), after the last source commit (`a796cf0`, 29/11 17:31); the same byte sizes as the 30/11 13:30 build it replaced (302,918 / 540,035 / 274,435 / 504,790). Grepped userscript / extension: the §43 toast `no saved upgrade is in a town of this account` 1 / 1, `waitForRequestSlot` 3 / 3; Empire Overview `ikaBoardDataImportedAt` 1 / 1. So it holds §41–§43. The 01/12 round changed `build/build-extension.mjs` (a refactor, the manifest byte for byte the same) and tests only. Not compared byte for byte with a fresh build. **Whether it is installed in the browser is not known.** |
| Tests | 02/12, after plan §2.BA: `npx vitest run` **45 files, 1293 passed**, and no Vite native-loader warning any more (1290 after §2.AZ, 1273 after §2.AX, 1251 after §2.AW, 1244 after §2.AV, 1241 after §2.AU, 1225 after §2.AT on 01/12, 1197 before it); `npm run typecheck` (both `tsconfig.json` and `tsconfig.strict.json`) exit 0; `prettier --check src build` clean: the seven files it flagged (three tests — `core/ikariam/http.test.ts`, `features/transport-buttons.test.ts`, `town-cache.test.ts` — `build/build-extension.mjs`, `build/build.mjs` and the two Vite configs; an earlier note here said five) were run through `prettier --write` on 02/12, formatting only (`git diff -w` shows line breaks and brackets), tests and typecheck the same after it (commit `8f77ef2`); since §2.AX, `tools/wine-transport.js` and its new test pass too; no `@ts-nocheck` / `@ts-ignore` / `@ts-expect-error` in `src` or `build` (grep: 0). **Test environment (02/12, plan §2.AX):** the user moved `happy-dom` to 21 and `jquery` to 4 (`21031c9`); `jquery` is back at `^2.2.4` — the npm package is used by the tests only, and the userscript `@require`s jQuery 2.2.4 from the CDN (`build/vite.empire-overview.ts`), so the tests run the board's real version. happy-dom 21 does not load iframe pages by default and jQuery 2.2.4 opens an `about:blank` one: `startup.test.ts` turns it on in its `@vitest-environment-options` docblock (a file's options replace the config's). `npm audit` lists jQuery ≤ 3.4.1 XSS advisories — they apply to the 2.2.4 the userscript has always loaded on the game. |
| Data files on this checkout | `sample/` holds only `1`, `2` (network captures with a live token — never copy into tests), `dump.js`, `prompts/`, and two Page crawls of 25/11 (`…-10-08-19`, `…-10-09-25`). **No bug report, no Research crawl, no review report** (`sample/review-source/` absent); `tools/output/` absent. Anything below that needs one of those files needs the user to supply it again. |

---

## B. Waiting on the game — a measurement or a file from the user

| # | What is open | What settles it | Detail |
| - | ------------ | --------------- | ------ |
| 1 | **Town switches that do not land.** Two kinds: the page reloads into another town; or the server answers the switch **without a reload** and the queue defers round and round until the player switches by hand. One cause found and fixed in code on 23/11 (a switch sent on a page that `backToCity` had just clicked away from → an 8 s "page leaving" mark the runner, keep-alive, Pirate and notepad sync wait on) — **untried**; whether 8 s is enough is not measured. The no-reload kind has no explanation. | A Bug Report taken after a switch that did not land, with the current build: `gameData.townSwitches[]` (answer, token tags, the tool's last requests). The 11/11 report already held 5 such records and no-reload answers on 09–10/11, **never analysed** — that file is not on this checkout. | §6, §27, §32, §36 part 3, §38 part 9 |
| 2 | **`wineSpendings`: gross or net of the Wine Press?** 26/09: `ikariam.model.wineSpendings` read gross. 25/11: a fetched Town Hall's `headerData.wineSpendings` read net in 6/6 towns. If the model is net now, `modelWineConsumption` (`core/ikariam/model.ts`) takes the press off twice and Auto Wine / the town cache under-count by the press's percentage; the board already misreads a net figure that equals a `wineUse` entry (150, 300) as gross. Not fixed, by agreement, until measured. | In one town with a Wine Press, at the same moment: Crawl → By id, JS `ikariam.model.wineSpendings` on the city view, and Crawl → Research; compare with that town's `headerData.wineSpendings`. | §2 "Added 25/11", §40 part 5, §42 part 6 |
| 3 | **`parseFinances` maps the Finances table's rows to towns by key order.** The table's cell layout was never captured; the 25/11 Research files that held it are gone. | A new Crawl → Research, or Crawl → Page on the Finances screen. | §42 part 7 |
| 4 | **The popup frame's header and footer width** after the frame was made to size to its content (narrow dialogs such as Pirate's 400 px may sit under a 480 px header; wide ones may run off a small screen). | Crawl → By id, HTML, on `ikaMationTransporterDialog` with Transport Settings, Auto Build Settings and Pirate Settings open — send the files. | §38 parts 2, 5, step 3 |
| 5 | **E1 — does the game write a thousands separator or a `k` at the six Empire Overview count sites?** (`readGameCount` handles both; whether it was needed is not known.) | Crawl → By id, JS, on a barracks page with units in training: `[...document.querySelectorAll('#unitConstructionList .army')].map(e => e.nextElementSibling.textContent)` | §38 part 8, step 3 |
| 6 | **The Chrome extension has never been confirmed to load.** Its manifest was refused until `9c363f7`; since then nobody has loaded it, and §39 stripped its comments. Everything that is the extension's own (the content script injecting `page/*.js`, two bundles sharing the page without Tampermonkey's sandbox) is unseen. | Switch both userscripts off in Tampermonkey; `chrome://extensions` → Load unpacked `dist/extension` (or Reload its card) → no error; the board and the panel appear and work. | §21, §39 |
| 7 | **Does a Research crawl move the tab the player sees in the Research Advisor**, and does asking the open track last put it back (`restored: true` only means that request was answered)? A track switch (`noViewChange`) moving the token is not measured either. | Run Crawl → Research with the advisor open on a non-default track, then look at the advisor. | §40 part 6, §41 part 2 |
| 8 | **Does `pagehide` fire on the game's own reload for a town switch?** If not, the tab's busy mark stays up to 2 minutes and that tab's page-load notepad sync and runner wait with it. | Observe on the game (a log line around a switch). | §37 part 7 |
| 9 | **Do both userscripts see one page `window`?** The request gap between the two bundles relies on it (`pageWindow.ikaToolLastRequestAt`). | Observe in a browser. | §42 part 10 |

---

## C. Waiting on a decision from the user

- **R — an update channel: the URL.** The user answered 02/12: yes, later — they will give the public URL for `@updateURL` / `@downloadURL`. Until then both scripts have no update channel (the old check that pointed at the original script was removed). Plan §6 question 5; handover §19.
- *(Closed 02/12, plan §2.AZ: the `stockTitle` wording fixed; the Auto Build Settings dropdown's two cases fixed as the user chose; of the two 05/11 crawl oddities, M_Pyrewood's `0, 0` is handled either way since plan §2.AX and the identical stocks were dropped by the user.)* Kept for the record: **two oddities in the 05/11 wine crawl files**, asked then: Illidan's M_Pyrewood at `stock 0, consume 0` (no tavern, or not measured?); stocks identical to the unit between the 09:20 and 09:50 crawls (stale board or cache figures?). §33 part 6.
- **What reformats the `dist/` userscripts with prettier after the build** (option C of §39: −29 KB / −38 KB with no code change). The user has not asked to look. A new data point (02/12): the 12:51 userscripts were 308,576 / 539,631 bytes and the 14:16 ones 280,889 / 502,799 — 27.7 KB / 36.8 KB less, close to §39's prettier difference, so the 12:51 ones were probably reformatted after the build; the 14:16 and 14:32 ones still had their built size when listed at 14:3x. Not verified.
- *(Done 02/12, plan §2.BA.)* ~~**Fix the same Vite warning for `vitest.config.ts`?**~~ It imports `./build/shared` without an extension, and every test run prints the native-loader warning for it. The user asked for the two userscript configs only (plan §2.AY).

---

## D. Known defects, not fixed

Product defects that are known and open. Each is either waiting on a choice, or was left on purpose — the reason is given.

| Defect | Status | Detail |
| ------ | ------ | ------ |
| Build's Start Timer started with a list, the list built out while Transport still ships → the button reads "Stop Timer" until the queue drains | **The user chose not to fix** (29/11) | §43 part 6 |
| Two tabs checking at once can still both act: F1 narrowed the race, did not close it; the busy mark is checked once before a sync starts; a task longer than 2 minutes loses the protection | Open, narrow | §37 part 7, §38 part 7 |
| A shipment whose submit the game refuses (stale token) is counted as sent | Kept on purpose: rather lost than sent twice | §38 part 7 |
| A town whose only sea slot is a building site (port being upgraded, or a shipyard — the slot does not say) passes `townHasPort`; the handler then waits up to 15 s for a form that never comes and **defers** (since §18: `townHasBuiltPort`, `src/send-resources/features/send-resources.ts:238-249`). So each lap costs that town 15 s; nothing is dropped | Left as is | §18, §7 |
| Levels with no figures: Chronos' Forge, Palace, Governor's Residence, Pirate Fortress, Temple past their listed levels; every building past the end of its s303 window (e.g. Dockyard > 51); Palace and Governor's Residence > 30. Costs and time read `0` there, so the building reads as upgradable. High-level times are coarse ("9Y 5M"), and ×2 doubles the error | Waiting for a source of figures; a crawl from another server needs its factors checked on overlapping levels — do not assume ×2 and ÷0.86 | §11, §19, plan §2.U part 4 |
| Auto Wine: the shipping order uses hours left **now**, not on arrival | **The user's choice** (17/10: "hours left", the on-arrival option not taken) | §23, plan §2.Y |
| Auto Wine and Crawl Wine's CSV count the wine on its way to a town (plan §2.AX, §2.AZ): the larger of the tool's own record (its shipments, on routes with a known time) and the fleets the board saved (hand shipments too, once the board has seen them in its military view). The larger, not the sum, so never twice — it may count too little; a recalled fleet stays counted until its arrival time | Open, narrow | plan §2.AZ part 5 |
| `tools/wine-transport.js`: whole-ship rounding moves towns off the common target (~6.6 h at 500 per ship); run on Node v24 only. (Ship capacity, which Auto Wine's Import rounds with — not the tool — is kept per account since 02/12, plan §2.AZ; an account not calibrated since still reads the old browser-wide figure.) (Names with commas and a town with no figure were fixed 02/12, plan §2.AX; a crawl file written before then still holds `0` for such a town) | Not fixed | §33 part 6 |
| After ▲ on the board the game's own resource header keeps the old figures until the next page change (`fetchTown` feeds the board, not the game's responder) | Not fixed | §20, §7 |
| A walking scan now goes on after a switch reloads the page (02/12, plan §2.AX), in the same tab, within 5 minutes; what started it (Auto Wine's Start, Crawl Wine) is not resumed — the toast asks for it to be pressed again, the user's choice; Auto Wine's Import keeps its file in `sessionStorage` and the next press uses it (plan §2.AZ) | Open, narrow | plan §2.AX part 7 |
| The Bug Report toast cuts the newest bug to the room left under its 15 s cap, and leaves it out below 12 characters (02/12, plan §2.BA; measured with the toast's own `toastDuration` for 23-, 42- and 50-character accounts with quick upgrades and `createPopup` unreadable). Computed, not measured: without that line the message still reaches the cap for an account name of about 57 characters or more | Open, narrow | plan §2.BA part 3 |
| Log lines stored before 22/10 are still HTML-escaped (the two unread keys, `ikaQueueNoteMachine` and the panel's `ikaWindowOpen_<id>`, are deleted at start since 02/12, plan §2.AV) | Left as they are | §24 |
| `features/barbarian.ts`: both observer branches call `annotate(…, true)`, so the label's other form, `ships (total)`, is never drawn (found writing its tests, 01/12) | Not changed: dead branch, behaviour as the user chose on 03/10 | plan §2.AT |
| With the storage full, a result the queue cannot take is kept in `sessionStorage` and applied by the tab's next page instead of running the task again (02/12, plan §2.AW; this closed a resend on every page load, and a dropped task running for ever). What is left: `sessionStorage`'s own quota in Chrome is from the documentation, not measured, and with a quota shared with `localStorage` (older Firefox) nothing is kept, as before; `sessionStorage` is per tab, so another tab that takes the `TabLock` during the reload can run the task; the `resultNotRecorded` toast says the task "ran" even for a task with no handler | Open, narrow; not measured | plan §2.AW part 7 |
| The 05/10 review's remaining 💡 items: time constants and magic numbers. AP "N/undefined", a storage write failing after a shipment re-running it, and `TabLock` swallowing a rejection were fixed on 02/12 (plan §2.AU); the IkaLogs setting was removed on 02/12 (plan §2.AV) | Not re-verified since 05/10; the report (`sample/review-source/review-src-2026-10-04.md`) is not on this checkout | §7, §22 |

---

## E. Coverage gaps — product believed correct, test missing

Checked 01/12 where marked.

**None open.** The eight gaps listed here were closed on 01/12 (plan §2.AT): two were already covered by tests added on 27–28/11 (a break turned them red), six got tests, each seen red when the rule it pins was broken on purpose. What the tests cannot reach: `tools/collect-dom-report.js` has still never run in a browser, and the manifest's test checks the patterns, not that Chrome loads it (section B, row 6).

---

## F. Assumptions never measured, and errors never analysed

The code relies on these, or a bug report showed them; nobody has checked.

| What | Detail |
| ---- | ------ |
| Discounts and upgrade times round with `Math.round`; the game may floor (one old wiki point, 64 × 0.98 = 62.72 shown as 62, hints so). The order buff → Chronos' Forge → government is the user's formula, not compared with the game's own times | §11, §14, §7 |
| `TOWN_SETTLE_MS` (1200 ms) may be too short after a switch, so a free town can read as building (the previous town's `.constructionSite` still on screen); a probe is described in §6 | §6, plan §2.E |
| `openPendingView` opens a board view the moment the board's `init` is done — if the game is still loading, the dialog may flash and vanish | §6 |
| Whether every town gets its turn in an Auto Build lap (the W-Clone1 case of 28/09) was never seen in a log | §6, plan §2.F |
| The notepad: the `view=avatarNotes` response body was never captured (the text is found by the box's id); the 200-character limit is the user's figure; `saveAvatarNotes` takes any object answer as written | §29, §30 |
| The game's building names against the page's `title` (`` ` `` in Forester's House, `’` in Gods' Shrine): where they differ, a saved entry is never pruned and a renamed notepad copy never matches — so one extra level is not ruled out for those buildings | §37 part 7, §38 part 8 |
| Wine production is assumed to stop at a full store (the town cache's projection) | §28 |
| The game's CSS overriding `hidden` on the panel's "Queue held" line | §36 part 4 |
| A Scan running alongside Crawl → Research is not refused | §40 part 6 |
| `Notification` inside Tampermonkey's sandbox (Empire Overview runs `@grant unsafeWindow`): a board checkbox answering "This browser cannot show notifications" would mean it is not there | §7, §19 |
| Whether Escape on the game also reaches the game's own popups (the listener is on `document`) | §27 |
| The board's town tables scroll at five rows: a horizontal scrollbar, dragging a town while scrolled, a full `DrawTables` resetting the scroll | plan §2.I part 4 |
| K's level labels: where they sit (the CSS is a guess) and whether they follow an upgrade without a reload | §7, §19 |
| **Never analysed:** ResizeObserver ×151 in the 29/10 report; a switch request for city id 297039 answered with no `custom` (26/10) and `city id 297039 -> not a response array: undefined` (02/11) — not known what sent it | §27, §30, §32 |
| **Never explained:** on 24/10 a queue made in Transport Settings would not send until the user pressed Scan and set it again — Scan neither reloads the page nor touches the switch form | §27 |

---

## G. Never tried on the game

The last test on the game as a round was 04/10 ("roughly ok", a general verdict, no file — plan §2.Q). **Nothing from §2.R / handover §17 onward has been tried as a round**; only ▲ (which led to §20), the 25/11 crawls, and what bug reports happened to show. Each round's own "What to try on the game" list is at the end of its section in the backup; grouped here by area:

- **Auto Build and its dialog:** §37 (town dropdown, planned level in red, cascading `−`, levels already built pruned); §38 steps 1 and 4 (one row per building, Clear All by dropdown; no switch lost after "Back to the town view"); §43 (the refusal toast); §24 (a cell turns upgradable by itself); §19 K (level labels on the city view).
- **Transport and Auto Wine:** §31 (stock beside each amount); §38 step 2 (table on the right, Amount block 520 px, Clear All); §18 (whole ships, wine drunk on the way); §23 (driest town first); §28 (source picked by itself); §33 (Crawl Wine every town, the cross-account tool, Import); §36 (a start of the queue lifts Pirate's hold).
- **The notepad shared between computers:** §29, §30 (claim before the building opens, `Q1` → `Q2`); §38 step 6 (an Import does not delete on other computers).
- **Pirate:** §34 (timed captures, captcha holds the queue, capture points, 400 px dialog); §36 (fortress opened from another town); §38 step 5 (two tabs).
- **The Empire Overview board:** §19 (2.6 sync mark, R, J notifications, E ▲ with a Bug Report after one success and one refusal, 2.8 stock tooltip, U levels past 50); §20 (▲ turns the cell); §22's list; §42 (token kept in step, the 5-second window on upgrades, Import not undone by an open board, upgrades longer than 24.8 days).
- **Panel and windows:** §17 (ten-row lists), §26 (groups and window fold), §27 (Escape folds, no ×); the behaviour changes of the 25/09 review (plan §2.D, "Đã sửa nhưng đổi hành vi").
- **Crawls:** §25 (Building, Wine), §38 step 3 (By id); Page and Research were run by the user on 25/11.
- **The extension:** section B, row 6.
- **Plan §2.AZ (and §2.AY), in the `dist/` of 02/12 17:15 (section A; §2.BA's toast fit is not):** the Auto Build Settings title following the dropdown (the game's title markup was never captured) and the extra line for a town missing from the list; Auto Wine counting wine sent by hand; the kept Import file; the per-account cargo after a Calibrate in two accounts.
- **Plan §2.AX, in the `dist/` of 02/12 14:16 / 14:32 (section A):** `—` beside the amount in Transport Settings for a town the board has no figure for; a walking scan going on after a town switch reloads (the model unreadable); Auto Wine counting the wine the tool sent that has not landed; the shorter Bug Report toast; `tools/wine-transport.js` on a real crawl (a name with a comma, a town with no figure).
- **The 02/12 rounds (plan §2.AU–§2.AW), in `dist/` since 02/12 12:50 (section A):** the runner stopping when the full storage refuses a result, and the next page applying the kept result instead of sending again; Pirate retrying lost requests for 5 minutes; action points past Town Hall 65; the Auto Wine preview's order; the import's confirmation text; the production spans with the model late; the IkaLogs checkbox gone from the board's Settings tab.

If something fails on the game: press Bug Report at once and put the file in `sample/` — it carries the last 200 log lines, the town-switch records and the traces. Check which build is installed before reading a report as evidence of a fix (§16).

**If a page is stuck reloading**, from the console: `localStorage.isAutoBuildStart = "false"; localStorage.isAutoReload = "false";` — pressing Stop Timer can land mid-reload and not stick.

---

## H. Decided not to do — do not restart

From the plan's §4.2 / §5 and the backup's §5; listed so nobody picks them up by mistake:

- **2.7** (incremental board redraw) only on a concrete bug.
- **F, G, I, M, N, Q** not now; **O** not needed (the game has its own notepad) — the user, 04/10.
- **L** not built (attack ships are the player's tactics); **P** dropped (the game already asks for a security word) — the user, 25/11.
- **Minifying the userscripts** not chosen (stack traces in bug reports would be unreadable) — §39.
- No Anti-Captcha, no merging the panel into the board, no `chrome.storage`, no EJS — backup §5, plan §4.3.
