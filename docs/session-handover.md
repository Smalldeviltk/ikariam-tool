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
| Git | After `git fetch` (02/12, end of day): `origin/refactor` = `HEAD` = `4f2f50e`, `git rev-list --left-right --count origin/refactor...HEAD` = `0 0`. The 02/12 rounds (plan §2.AU–§2.AW) are `c562bf9` (code and tests: 19 files in `src`, `add-script.ts` deleted) and `4f2f50e` (their write-up), committed at the user's request and pushed outside this session at 12:30 (the remote ref's reflog: "update by push"). **Not committed:** the prettier run on seven files (row Tests) and the commit status brought up to date in the plan, this file and `project-summary.md`. History: §43 is `a796cf0` (code, 29/11 17:31) and `df023e0` (docs). Committed 01/12 at the user's request: `c346fe6` (the full handover moved to `docs/backup/`, this file as open items) and `b7966e5` (one line per paragraph in the docs, status brought to 01/12) — pushed 01/12 15:09 outside this session (the remote ref's reflog: "update by push"). The 01/12 test round (plan §2.AT — eight coverage gaps, 1197 → 1225 tests) is `8cde7d2` and its write-up `5b810c2`, both pushed outside this session (after `git fetch` on 02/12: `origin/refactor` = `HEAD` = `5b810c2`, `0 0`). The 02/12 round of seven known defects (plan §2.AU) and the follow-ups the same day (`logInfo`, IkaLogs, the two unread keys — plan §2.AV; the result kept across reloads, the drops with the storage full, `add-script.ts` deleted — plan §2.AW) are `c562bf9` and `4f2f50e`, pushed (above). |
| Stale lines in the old documents | Corrected 01/12 in `improvement-plan.md` (header, a Git (01/12) line, §2.AS, the order in §5), `project-summary.md` (dates, §2.AS, tests, `dist/`, git) and `README.md` (§2.AS, the handover's new role); the plan's §2.AS lines keep their old wording with a "lúc viết chưa commit; sau đó …" note, as the documents do; the header date, the summary's Status and the §5 order row were rewritten. **The backup is left unchanged on purpose** — its §0, §1 and §43 still say §43 is not committed and `dist/` is the 25/11 build. |
| `dist/` | **Does not hold the 02/12 rounds (plan §2.AU–§2.AW)** — unchanged since 01/12 (listed 02/12: userscripts 15:08:40–41, extension 14:15:48). Rebuilt **01/12** outside this session (extension 14:15:48, userscripts 15:08:40), after the last source commit (`a796cf0`, 29/11 17:31); the same byte sizes as the 30/11 13:30 build it replaced (302,918 / 540,035 / 274,435 / 504,790). Grepped userscript / extension: the §43 toast `no saved upgrade is in a town of this account` 1 / 1, `waitForRequestSlot` 3 / 3; Empire Overview `ikaBoardDataImportedAt` 1 / 1. So it holds §41–§43. The 01/12 round changed `build/build-extension.mjs` (a refactor, the manifest byte for byte the same) and tests only. Not compared byte for byte with a fresh build. **Whether it is installed in the browser is not known.** |
| Tests | 02/12, after the defect rounds (plan §2.AU–§2.AW): `npx vitest run` **44 files, 1251 passed** (1244 after §2.AV, 1241 after §2.AU, 1225 after §2.AT on 01/12, 1197 before it); `npm run typecheck` (both `tsconfig.json` and `tsconfig.strict.json`) exit 0; `prettier --check src build` clean: the seven files it flagged (three tests — `core/ikariam/http.test.ts`, `features/transport-buttons.test.ts`, `town-cache.test.ts` — `build/build-extension.mjs`, `build/build.mjs` and the two Vite configs; an earlier note here said five) were run through `prettier --write` on 02/12, formatting only (`git diff -w` shows line breaks and brackets), tests and typecheck the same after it; **not committed**; no `@ts-nocheck` / `@ts-ignore` / `@ts-expect-error` in `src` or `build` (grep: 0). |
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

- **R — an update channel.** Publishing the build at a public URL for `@updateURL` / `@downloadURL` is an outward-facing step; until decided, both scripts have no update channel (the old check that pointed at the original script was removed). Plan §6 question 5; handover §19.
- **Transport Settings stock: `0` or `—`** for a town the board lists but has no figure for. Read from code: the board creates every own town at `_current = 0` before any Scan, so such a town shows `0`, indistinguishable from an empty store. The `stockTitle` wording ("as saved at the last Scan") is also not quite right — the figure is the board's estimate at its last save. §31.
- **Two oddities in the 05/11 wine crawl files**, asked, no answer: Illidan's M_Pyrewood at `stock 0, consume 0` (no tavern, or not measured?); stocks identical to the unit between the 09:20 and 09:50 crawls (stale board or cache figures?). §33 part 6.
- **Auto Build Settings dropdown, two cases**, asked, no answer: the popup title stays on the town on screen while the dropdown shows another; a breadcrumb name matching no dropdown entry leaves the dropdown on its first town while the table shows the open one. §37 part 1 / part 7.
- **What reformats the `dist/` userscripts with prettier after the build** (option C of §39: −29 KB / −38 KB with no code change). The user has not asked to look.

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
| Auto Wine: wine already at sea is not counted (the preview's order was fixed 02/12, plan §2.AU) | Not fixed | §23, §7 |
| `tools/wine-transport.js`: whole-ship rounding moves towns off the common target (~6.6 h at 500 per ship); ship capacity is a per-browser flag, not per account; names with commas not handled; run on Node v24 only; a town with no figure is written at stock 0 and gets a large share | Not fixed | §33 part 6 |
| After ▲ on the board the game's own resource header keeps the old figures until the next page change (`fetchTown` feeds the board, not the game's responder) | Not fixed | §20, §7 |
| A scan that falls back to walking (model unreadable) stops at the first switch, since a switch reloads; Auto Wine's Start and Crawl Wine then never finish | Not fixed | §12, §13 |
| The Bug Report summary toast always runs to its 15 s cap (the `skippingOtherAccount` toast was moved into the confirmation on 02/12, plan §2.AU) | Not fixed | plan §2.I part 3 |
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
- **The 02/12 rounds (plan §2.AU–§2.AW), not in `dist/` yet:** the runner stopping when the full storage refuses a result, and the next page applying the kept result instead of sending again; Pirate retrying lost requests for 5 minutes; action points past Town Hall 65; the Auto Wine preview's order; the import's confirmation text; the production spans with the model late; the IkaLogs checkbox gone from the board's Settings tab.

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
