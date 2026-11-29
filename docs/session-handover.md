# Session handover

Written for whoever picks this branch up next — a fresh agent session, or a
human reading it cold. It carries the things that are **expensive to
rediscover**: measured facts about the live game, decisions already made, and
the traps this branch has already fallen into.

It deliberately does **not** repeat the feature status. That lives in
[improvement-plan.md](improvement-plan.md), which is kept current; read it
second. [project-summary.md](../project-summary.md) covers what the TypeScript
port changed and what is still unverified.

Last updated: 29/11/2026.

---

## 0. Read this before touching anything

**Automated shipping: fixed on 04/10 (§16, plan §2.O part 4), and the user
tried it on the game the same day: "roughly ok"** (§17). The game had
replaced the trading port's destination list, so `SEL.dockCities`
(`.cities.clearfix > li > a`) matched nothing and every `sendResource` task
waited 15 s and threw. The form is now opened directly with
`?view=transport&destinationCityId=<id>`. The paragraphs below about the
broken port are kept as history.

**Two rounds on 25/09.** The first — two user-reported bugs and part of Auto
Wine — is committed as six commits (pushed since); the write-up is
`improvement-plan.md` §2.C. A third bug, Auto Build losing its queue while a
town is building, is still open and waiting on a log from the user (§6).

The second round is a code-quality review of the whole of `src/` and the
fixes for nearly all of it, committed as `1983f45` (§8). What was left, and why, is
`improvement-plan.md` §2.D — read that before starting another review, so
the same ground is not covered twice.

*Superseded 04/10 by the port fix — kept as history:* **Do not press either
Start Timer until that is fixed.** The runner now gives
up on a task after five consecutive throws, so instead of looping forever the
queue quietly empties — roughly 80 s per task. Queued shipments are recoverable
(Save in Auto Wine Settings queues the run again; since 02/10 Auto Wine's
Start also switches Transport's timer on, so do not use it for this); the
Auto Build config is not touched.

*(Captured 03/10 through Bug Report — §2, "Added 03–04/10".)* The capture
that unblocks it: one paste of the crawler with `#js_transportPanel`
open, a second after clicking `a.action_transport` so the shipment form is on
screen. `portForm.present` is `false` in all five existing captures, so
`#textfield_*`, `#submit` and `#slider_freighters_max` have never been checked
against the live game either.

**26–28/09: an Auto Build round on a second account** (`SClone1`, three
towns) — see §9. Six bugs, all fixed and committed (`453482b`, `24061f0`).
Auto Build now builds on that account. **It needs the Empire Overview board
on the page**: without it, town switches go through `#changeCityForm`, which
reloaded the whole page from the runner and put it in a reload loop (§2, §6).
The user tests with both scripts on. *Superseded 02/10 (§13): every switch
reloads — it is the game's own answer — and the loop was the coordinates;
the form is now the first route and Auto Build no longer needs the board.*

**28–29/09: three more rounds, committed as `1f7c0e7` (docs in `4841fb9`),
pushed** — see §10, and `improvement-plan.md` §2.F–2.H for the full
write-ups:

- **Auto Build runs in laps again, as the original did** (§2.F). One task per
  town, for its first saved upgrade; a busy or short town ends its turn; the
  next lap comes with the keep-alive reload (2 minutes). It was hopping town
  every second and never reaching the last town of the lap.
- **Four unblocked plan items** (§2.G): H (cross-tab lock), D (striped full
  store), the second half of 2.4 (idle ships and action points in the
  footer), and `backToCity` logging who called it.
- **Two dialog changes the user asked for** (§2.H): Auto Build's "Run queue"
  is Save again; Transport Settings takes one amount per resource.
- Plus `needingShip` now uses the calibrated merchant capacity (500 default)
  instead of 520.

None of it has been seen on the live game. `dist/` was rebuilt by the user on
29/09 at 01:33 and contains all of it (§1).

**29/09 evening: four changes the user asked for, committed as `a62e8dd`
(docs in `066eb44`), pushed** — the write-up is `improvement-plan.md` §2.I: the Transport
Settings amounts in two columns, "Warning wine" no longer raised for a town
whose wine is not going down, every `window.alert` of both scripts turned into
a toast that fades by itself (`confirm()` kept), and the board's town tabs
capped at five towns with the rest scrolling.

**Then one bug the user reported, in the same commit** — `improvement-plan.md`
§2.J: with no idle ships, a shipment's `retry` held the head of the queue and
every upgrade behind it waited too. The runner now blocks only the type that
returned `retry` (§5). `dist/` built by the user on 29/09 at 22:30 contains
all five (§1).

**30/09–01/10: plan items U and V — the building tables now come from the
game, committed as `6ed66c6` and `c38dca4` (docs in `b9f1d7a`), not pushed**
— see §11. The wiki was out of date: 3,795 of 3,900 cost cells in
`Constant.BuildingData` differed from the game. The tables were regenerated
from the game's own Help > building details pages, captured with a temporary
**Crawl Building** button (raw files in `docs/wiki/`): costs, time (now a
table of seconds, not the `{a, b, c, d}` formula), the effect tables, and a
logical `maxLevel`. Reduction buildings are capped at 50%. Levels past 50
have no figures yet. `dist/` built by the user on 01/10 at 02:23 contains all
of it; none of it has been tried on the game.

**02/10: two changes the user asked for, committed with §13 as `4f9436c`
(docs in `3209964`), not pushed** — see §12, and
`improvement-plan.md` §2.K: ↑/↓ buttons that move one row at a time in the
queue view, Transport Settings and Auto Build Settings; and Auto Wine's
**Start** doing the whole routine (scan, wait for it, Load, Save, queue,
switch Transport's timer on), with **Save** in Auto Wine Settings now
queueing the run too. Not in `dist/`, not tried on the game.

**02/10, later: five more, in the same commits (`4f9436c`, docs
`3209964`), not pushed** — see §13, and
`improvement-plan.md` §2.L:

- **A shipment waits rather than send a few units.** When the source holds
  less than the task still needs *and* less than one ship's cargo — a
  merchant ship, or a freighter when no merchant is idle — the task defers.
- **Transport Settings takes 0 as "none"**, like an empty field.
- **Each Start Timer runs only its own task type** (`allowsType` on the
  runner). Build's timer no longer ships queued shipments.
- **The display strings left over from §2.D are gathered**, and the building
  list no longer reads the words "Under construction".
- **1.4: a town switch reloads the page, by the game's own design**
  (measured; §2). `gotoTown` now switches through the form first and will not
  send the same switch twice after a reload that did not land.

Not in `dist/`, not tried on the game.

**03/10: three things the user asked for, committed as `7ed3a85` (docs in
`b45f792`), not pushed** — see §14, and
`improvement-plan.md` §2.M:

- **Send Resources has a left-menu entry again, like Empire Overview's —
  WITHOUT the `expandable` class.** The 25/09 entry broke the header
  refresh. Three console experiments on the live page settled why (§2,
  "Added 03/10"): any extra `expandable` entry breaks it, before or after
  Empire Overview's `slot99`; an IkaEasy-shaped entry (`slot<index>`, no
  `expandable`) does not. The corner button is now only the fallback for a
  page without `.menu_slots`. **Never give the entry `expandable`.**
- **The Send Resources window remembers whether it was left open**, and
  opens on the very first load — as the Empire Overview board does.
- **Upgrade times on the board take two more reductions**: the server's
  construction-time buff, typed per account in Send Resources' account
  table (shown as text; ✎ opens a field, ✓ saves), and the town's Chronos'
  Forge (×0.8 per level). Rounded to whole seconds.

In `dist/` (built 03/10 22:54), not tried on the game.

**03/10, later: Bug Report reworked, and what its first file settled —
committed 04/10 as `32fe3ba`** — see §15, and `improvement-plan.md` §2.N:

- **Bug Report always saves a JSON file** (`ikariam-bug-report-<account>-<UTC
  time>.json`) instead of copying to the clipboard — two pasted reports were
  cut at 50,000 characters and lost their end. It carries `gameData`: the
  game's `createPopup` source, and the shipment form if it is on screen.
  Once saved, the recorded bugs are cleared.
- **§2.D's last finding is closed**: `createPopup`'s parameters are named
  from the game's source (`popupType`, `className`), and the dialogs pass
  `null, null` instead of `"???", "class"`.
- **Empire Overview no longer reports `[name, null]`** as a malformed ajax
  entry — it is the game's normal shape after a town switch.
- **Open: an Auto Build town switch to M-Eretria that did not land**, with
  the runner throwing every second instead of dropping the task after five
  (§6). Needs the log, which a bug report does not carry yet.

In `dist/` (built 03/10 22:54, grepped), not tried on the game.

**03–04/10: two more Bug Report files, and two rounds of fixes —
committed 04/10 as `32fe3ba`** — see §16, and `improvement-plan.md` §2.O and §2.P:

- **Why the runner never dropped the failing task: `console.error` is not a
  function on the game's page.** The runner's catch called it, threw, and
  never reached the streak count. Every console call of Send Resources and
  core now goes through `writeToConsole` (`core/logger.ts`).
- **The trading port is fixed in code** (§2.A): the second file caught the
  shipment form, every old form selector still holds, and the destination
  is set by opening `?view=transport&destinationCityId=<id>`.
- **Bug Report carries the last 200 log lines**, and the "did not land"
  message no longer carries the seconds (they defeated deduplication).
- **Seven small items**: resource labels, the redundant Close button,
  `needingShip` rounds up, a month is 30 days in both formatters, the
  queue's ▶ follows the task the runner is on, "Warning wine" once per town,
  Space belongs to Empire Overview alone.
- **Still open: why the switch to M-Eretria did not land** (§6) — needs a
  report with the log, now that it carries one.
- **The installed userscripts are older than `dist/`** (§2): rebuild, then
  reinstall both.

In `dist/` since the 04/10 09:09 build.

**04/10: the user tried it all on the game, then asked for two more
things — §17**, and `improvement-plan.md` §2.Q and §2.R:

- **On the game, with the 09:09 build: "roughly ok"** ("cả 2 tạm ok") for
  both the list of things to try (the port, the runner, the menu entry,
  build times, §16's small items, and every older "try on the game" list
  back to the 26–28/09 round, and U/V) and the M-Eretria switch, which did
  not come back. A general verdict — no file, no log, no per-item report —
  so nothing in it counts as measured (§17).
- **The panel's queue and Transport Settings' shipment table show at most
  ten rows and scroll the rest**, measured per row (`capVisibleRows` in
  `core/dom.ts`).
- **Auto Build Settings has its Close button back** — §16 had removed it;
  the user asked for it again.

§17 is in `dist/` (04/10 09:44, grepped), not tried on the game. **§16 and
§17 were committed later that morning as `32fe3ba` (docs `ec3fdc4`).**

**04/10, midday: S and T, four small items, committed as `b2e9084`; the
user's `barbarian.ts` change as `3f8a51b`** — see §18, and
`improvement-plan.md` §2.S:

- **Auto Wine ships whole ships.** A town's share of one merchant ship or
  more is rounded down to whole ships; a share under one ship goes as it is.
- **Auto Wine counts the wine drunk on the way.** Each real shipment
  records its route's loading and sailing time from the form; Auto Wine then
  splits by what each town will hold when the ships arrive.
- Status line names an upgrade; a town whose only sea slot is a building
  site defers instead of throwing; the two lists' header rows stay in place;
  opening the panel redraws the queue.
- `barbarian.ts`: the Barbarian Village shows ships + 1, as the fleet does —
  the user's own change from 03/10, committed separately at their request.

**04/10, afternoon: the user answered plan questions 2 and 3, and six items
were built — committed as `c78b49e` (docs `0da427b`), not pushed** — see
§19, and `improvement-plan.md` §2.T:

- **2.6:** a ↻ mark in the Town header of the board's three town tables
  spins while Send Resources refreshes every town.
- **R:** the board's `CheckForUpdates` is gone — it read the ORIGINAL Empire
  Overview's version on greasyfork (script 764) and offered to install that
  over this fork. An update channel of our own waits on the user (a public
  URL).
- **K:** each building on the city view carries its level (`12`, `12→13`).
- **J:** desktop notifications — building finished, movement arrived, wine
  running low, task dropped — each with its own checkbox, all off by
  default. New files `src/core/notifications.ts` and its test (the user
  agreed to create them).
- **E:** a ▲ button in the Build tab's upgradable cells starts the upgrade
  with the game's own upgrade link. Every run keeps the game's two responses
  for Bug Report — the user asked for that, to check it on the game.
- **2.8:** the stock figure in the Resource tab has a summary tooltip.
  Everything else IkaEasy's resource tooltip shows, the board already had.

**04/10, afternoon: building levels past 50, from the user's crawl of
s303 — in the same commit, `c78b49e`** — see §19 and plan §2.U. s303's help pages show times
halved by the server and costs after the account's 14% research; they are
stored converted back (time × 2, cost ÷ 0.86), 704 new levels.

§18 and §19 are in `dist/` (built 04/10 13:11 from the working tree,
grepped). **None of §17–§19 has been tried on the game as a round, and the
userscripts installed in the browser are older than that build.**

**04/10, evening: a bug in E the user reported, fixed — committed as
`cefcc92`, not pushed, in the 21:21 `dist/`** — see §20, and
`improvement-plan.md` §2.V:

- **After ▲ the cell stayed idle.** The game started the upgrade ("Upgrade
  started" toast), but the board's cell kept showing the building idle and
  upgradable until a scan or a visit to the town. Most likely (read from
  code, not measured) the upgrade order is sent with the button link's own
  parameters only, without `backgroundView=city`, so its response carries
  no `backgroundData` — the only thing the board updates buildings from.
- **Fix, the user's choice:** once the game reports the upgrade started,
  the board loads that town again with `fetchTown` (the scan's request) and
  keeps ▲ locked until it is in. A failed refresh is recorded, and the
  "started" toast stands.

**04/10, evening, later: the Chrome extension had never loaded — fixed,
committed as `9c363f7`, not pushed, `dist/extension/` rebuilt** — see §21,
and `improvement-plan.md` §2.W:

- Chrome refused the manifest: `Invalid value for
  'content_scripts[0].exclude_matches[0]': Invalid host wildcard.` The
  forum exclusion `*://board.*.ikariam.gameforge.com/*` has its `*` in the
  middle of the host, which a match pattern does not allow. It is now in
  `exclude_globs`. The pattern dates from `e551bb8`, the toolchain commit:
  **every test on the game so far was the userscripts; the extension has
  never run.**

The documents for §20 and §21 are `e36516a`; the user's s303 crawl went in
as `180fead`; all at the user's request.

**05/10: a review of all of `src`, and its fixes — committed later as `1baf274` (docs `772a055`), in the
05/10 02:03 `dist/`, not tried on the game** — see §22, and
`improvement-plan.md` §2.X; the full report is
`sample/review-source/review-src-2026-10-04.md` (gitignored):

- **The board could stop recording everything until a reload.** jQuery
  2.2.4's `Callbacks.fire` has no try/finally, so one subscriber that threw
  left the topic firing for ever and every later response was queued and
  dropped. ▲ on a Palace or Museum did it: the fetched view went through
  `parseViewData`, whose parsers read the page. Fixed: subscribers isolated
  in `events()`, and a fetched response runs only the Town Hall parser.
- **A reload loop between two towns** while a shipment's source is out of
  action points (`retry` after a town switch). It now defers.
- Also: a fetched town no longer becomes the board's current town; no
  `actionRequest` token in Bug Report files; the import re-classifies every
  key and the board escapes names (XSS through a foreign export); town names
  read as text; Build's one-off Start survives reloads; a missing submit
  button no longer counts as sent; no wine warning for a source town; the
  first Bug Report snapshot kept; 39 plan references out of comments and
  test names (rule 11); dead code gone, the board's Website and Report Bug
  buttons included; three new test files. 645 → 698 tests, 38 files.

**17/10: two changes the user asked for — committed later as `21464dd` (docs `534f066`), pushed; not in `dist/`, not tried on the game** — see §23, and
`improvement-plan.md` §2.Y:

- **Auto Wine ships to the town with the fewest hours of wine left first.**
  Hours = stock ÷ hourly consumption, as the user chose; wine drunk on the
  way is not counted. Only the order the shipments enter the queue changed
  (`enqueueWineRun`); the split and the settings dialog's preview did not.
- **Auto Build Settings is at most 1250px wide**, wider scrolls sideways, the
  town columns keep their natural width, and the "List Building" column is
  pinned to the left. Pure CSS in `ui/styles.ts`; the first attempt
  (`max-width` alone) squeezed every column — see §23.

**The git facts in §1 were stale and are corrected there:** §22 is committed
(`1baf274` code, `772a055` docs) and `origin/refactor` is at `772a055`, so
nothing was unpushed on 17/10. **Checked again 22/10:** §23 is committed too
(`21464dd` code, `534f066` docs), `origin/refactor` is at `534f066` = `HEAD`,
and `git status --short` is empty. **Checked again 26/10:** §24–§26 are
committed too (`e7f2acb` code, `455047d` docs), `origin/refactor` is at
`455047d` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0, and
`git status --short` is empty. **Later on 26/10:** §27 is committed as
`fac13d6` (code) after a docs-only commit `3dff502`; `origin/refactor` is
still at `455047d`, two commits behind, not pushed. **Checked again 26/10,
evening:** §27's write-up is committed as `0baafe6`, and `origin/refactor`
is at `0baafe6` = `HEAD` — pushed by the user, `git rev-list --count
origin/refactor..HEAD` = 0. **Checked 29/10:** §28 is committed
(`1c41ce8` code, `1f631d4` docs) and `origin/refactor` is at `1f631d4` =
`HEAD` — pushed by the user, `git rev-list --count origin/refactor..HEAD`
= 0. **Checked 29/10, evening:** §29 is committed (`6d0c0a0` code,
`b033eae` docs) and pushed — `origin/refactor` is at `b033eae` = `HEAD`.
§30 is not committed. **Checked 30/10:** §30 is committed (`94d359e`
code, `71d5379` docs) and pushed — `origin/refactor` is at `71d5379` =
`HEAD`. §31 is not committed (`game-state.ts` + test, `ui/dialogs.ts`,
`messages.ts`, `app.test.ts`, and these two documents). **Checked
02/11:** §31 is committed (`ba2fb35` code, `6deabe9` docs) and pushed —
`origin/refactor` is at `6deabe9` = `HEAD`, `git rev-list --count
origin/refactor..HEAD` = 0. §32 is not committed. **Checked 05/11:**
§32 is committed (`9cfdc97` code, `d643967` docs) and pushed;
`origin/refactor` is at `8d0293d` = `HEAD`, `git rev-list --count
origin/refactor..HEAD` = 0. **`8d0293d` (03/11, "fix: put the tool's new
session token into the page, and send a refused town switch again once"
— `core/ikariam/http.ts`, `send-resources/navigation.ts` and their tests,
+250/−16) is committed and pushed but written up in neither document.**
§33 is not committed. **Checked 05/11, evening:** §33 is committed
(`8bf7308` code, `7816bdf` docs) and pushed — `origin/refactor` is at
`7816bdf` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0.
`8d0293d` still has no write-up. §34 is not committed. **Checked 10/11:**
§34 is committed (`7981e7d` code, 13 files, +2449/−11; `9a03cca` docs) and
pushed — `origin/refactor` is at `9a03cca` = `HEAD`, `git rev-list --count
origin/refactor..HEAD` = 0. §35 (documents only) is not committed.
**Checked 11/11:** §35 is committed (`cda5ff0` README and summary,
`32300fb` docs) and pushed — `origin/refactor` is at `32300fb` = `HEAD`,
`git rev-list --count origin/refactor..HEAD` = 0. §36 is not committed.
**Checked 21/11:** after `git fetch`, `origin/refactor` = `HEAD` =
`44eb873`. §36 is committed (`58c3da4` code, `b4e420d` docs, 11/11 10:42);
§37 is committed (`d9e42ac`, `44eb873`) and pushed; §37's write-up in
these two documents is not committed.
**Checked 23/11:** after `git fetch`, `origin/refactor` = `HEAD` =
`44eb873`; `git rev-list --count origin/refactor..HEAD` = 0. Then §38's
code was committed as `1c62a7c` (30 files under `src/`, +2838/−124,
15:46:10), and the new `docs/prompts/review-source-workflow.md` with these
two documents (and §37's write-up) as `7105b25` (15:46:40).
`1c62a7c` and `7105b25` were pushed by the user (a later fetch:
`origin/refactor` = `7105b25`). Then `349d8f3` (the `+ −` right-alignment),
`4560372` (this detailed write-up) and a commit fixing these status lines
were pushed at the user's request. `4560372` first said "four commits, not
pushed" — I had not fetched before writing it.
**Checked 25/11:** after `git fetch`, `origin/refactor` = `HEAD` =
`07275df`, 0 ahead / 0 behind. §39 (`build/build-extension.mjs` and these
two documents) is not committed. **Later on 25/11 (not fetched again):**
§40 is not committed either — `src/core/ikariam/http.ts`,
`src/send-resources/app.ts` (+ test), `diagnostics.ts`, `messages.ts`,
`ui/dialogs.ts` (`git diff --stat -- src`: 6 files) and these two
documents. **Checked 26/11:** §39 and §40 were committed on 25/11 as
`d66a890` (build), `6ad3365` (code and tests) and `b3c960f` (documents);
after `git fetch`, `origin/refactor` = `HEAD` = `b3c960f`, 0 ahead / 0
behind — pushed outside this session. §41 is not committed. **28/11, at the
user's request:** §41 and §42 committed — code and tests `3a7d2ae`, the
documents in the commit after it; **not pushed**. **Checked 29/11:** pushed
28/11 at the user's request; after `git fetch`, `origin/refactor` = `HEAD` =
`64a1135`, 0 ahead / 0 behind. §43 is not committed.

**29/11: Build's Start Timer no longer switches on with nothing to build —
§43, NOT committed:** with shipments queued and Transport's timer on, Build's
Start Timer read "Stop Timer" over no work until Transport was done, since
its flag only went off when the whole queue drained. The user chose "refuse
to start": a toast, the timer stays off, Pirate's captcha hold stays.
1192 → 1197 tests.

**26–27/11: a four-agent review of the whole tool, every finding fixed
but `parseFinances` — §42, committed 28/11 (code `3a7d2ae`, the documents
`64a1135`), pushed 28/11:** a fetched town's data no
longer lands on the town on screen off the city view; the session token
kept in step across both bundles; Import no longer undone by an open
board; Auto Wine's Save and Import wait for a task in flight, and Import
is cut to the storage room; ▲, long upgrades, tooltips, startup guards,
the models' figures; comments and dead code. 1133 → 1187 tests, 41 files.
Then a review of the change by the workflow (part 10): `wineUse2` gated to
s202, the request slot booked before the wait, three missing tests, nine
code-quality items — 1192 tests.
`parseFinances` needs a new Crawl Research (the old files are gone).

**26/11: what was left that needed neither the game nor the user — §41,
committed with §42 on 28/11:** `8d0293d` written up (§2 "Added 03/11", §5, §41); five more
crawl tests (1127 → 1132); the token comments of Research corrected (a view
was measured not to move the token); a wrong comment in `barbarian.ts`;
`README.md` and `project-summary.md` brought up to §40.

**25/11: two new crawls, Page and Research, and what their first files
settled — committed since as `6ad3365` / `b3c960f`, pushed; in the user's `dist/` of 25/11 17:01–17:02 (built
after the last source change, 16:57:23; grep `ikaPageCrawl` 1 / 1,
`researchTracks` 5 / 5 in userscript / extension); the crawls were run on
the game by the user** — see §40, and `improvement-plan.md` §2.AP.

- **Crawl → Page** opens a box of its own: open a game screen, press Crawl
  there; it saves every form with all its fields (hidden ones too), the
  controls showing, and the page's HTML without the tool's parts.
- **Crawl → Research** asks the game, for every town, for its Town Hall,
  Academy, Temple; once for the Palace, the Research Advisor, each research
  track, and Finances; it saves the answers raw, every token taken out.
- **V checked on one account (Arthas Menethil, 6 towns):** max population,
  scientists' gold, and satisfaction from tavern, wine served, museum,
  treaties, research and capital all match the board's formulas. Nothing to
  fix. **My own mistake on the way:** I first reported the board 250 short in
  towns without a Palace — the game's "+250 capital bonus" row is
  `invisible` there and not counted (§40).
- **L and P decided:** filling the Barbarian Village attack form stays the
  player's (tactics); the confirmation before abandoning a colony is dropped
  (the game already asks for a security word).
- **Open:** `wineSpendings` — the 26/09 measurement (model, gross) and the
  25/11 one (fetched `headerData`, net) disagree (§2, "Added 25/11").

**24/11: why `dist` keeps growing, and the extension bundle drops its
comments — NOT committed (`build/build-extension.mjs`, +4 lines, and these
two documents); the real `dist/` is not rebuilt for it (since rebuilt by
the user, 25/11 17:01 — §1 Build).** The growth is
real code: Send Resources + core went from 162 KB to 272 KB of code
(comments stripped) since 04/10, and the userscript already strips
comments, so `dist` follows it almost 1:1 (151 → 260 KB). Empire Overview
is flat (~505 KB). The user's `dist/` userscripts are also reformatted by
prettier (+11% / +7.6%, cause unknown). The user chose to
strip comments from the extension bundle (`comments: false`): measured on a
copy, `send-resources.js` 408,595 → 261,589 bytes, `empire-overview.js`
563,848 → 509,513. Minify was not chosen. 1116 tests pass. See §39.
**Correction:** the 23/11 report said `dist/` lacked `349d8f3` — true
of the 15:40 build, but the user had rebuilt at 16:00 (it holds it) and I
did not re-`stat` before saying so.

**22–23/11: Auto Build / Transport dialog layout, Clear All, Crawl by id,
error files for every crawl, the popup frame width, a review prompt for
this project, a review of all of `src` with its fixes, notepad copies named
after their building, one toast on a refused Wine scan, and Empire
Overview's thousands-separator counts fixed (E1/E2), and nothing started on
a page the tool has just clicked away from (the 23/11 bug report) —
committed (`1c62a7c`, docs `7105b25`) and pushed, with `349d8f3` and
`4560372` after them. **In the user's
`dist/` of 23/11 15:40** (userscript; extension 15:39), built after the
last source change (15:38:07) — grepped: `isPageLeaving` 5 / 6,
`forgetBuildListBase` 2 / 2, `ikaPirateCaptureOut` 2 / 2,
`readGameCount` 7 / 7. Not tried on the game. 1044 → 1116 tests, 40 files;
`npm run typecheck` (both configs) exit 0. See §38.**

**21/11: Auto Build Settings reworked, the saved queue checked, and no
notepad write under an open building — committed (`d9e42ac`, `44eb873`)
and pushed; NOT in `dist/` (still the 11/11 10:18 build, grep
`autoBuildTown` 0 / 0); not tried on the game** — see §37, and
`improvement-plan.md` §2.AM.

- **A town dropdown** in Auto Build Settings; the table shows the picked
  town's buildings and queue only; another town is read with `fetchTown`,
  not switched to.
- **The planned level in red** beside each building (`Tavern 15 (17)`),
  per slot; a **−** beside **+** takes the highest saved level off.
- **The queue column's − cascades** (11 12 13 14, remove 13 → 11 12); a
  finished upgrade still removes its own level only.
- **Levels already finished come off the saved list** (new file
  `features/build-queue-validation.ts`, the user agreed), when Auto Build
  reaches the town and when the dialog shows it; every doubt keeps the
  entry. A town missing from the dropdown is not run; its queue is kept.
- **The notepad does not write while a building is open:** a claim cancels
  the armed change sync (measured: it put the claimed entry back), and the
  change / page-load / Scan syncs wait while the account's runner — in
  this tab or another (`ikaRunnerBusy` in storage, 2-minute expiry) — is
  on a task.

**11/11: two Pirate fixes — committed since as `58c3da4` / `b4e420d`, pushed; in the 11/11 10:18 `dist/` (the
user's build, after the last source change at 10:14:46; grep
`ika_pirateOpenFortress` 1 / 1, `Queue held` 1 / 1); not tried on the
game** — see §36, and `improvement-plan.md` §2.AL.

- **Start Auto Wine queued but nothing ran** (bug report of 11/11): the
  captcha hold from 10/11 15:35 was still on, and Start Auto Wine with
  Transport already on cleared nothing. The user chose: **any manual start
  of the queue lifts the hold** (Transport/Build Start Timer when switching
  on, Build's Start, Auto Wine's Start, Import), and the Pirate group shows
  **"Queue held…"** while it is on.
- **The Pirate Fortress did not open from another town.** Pirate now
  **switches town first**; the switch reloads the page, so the open is kept
  in `sessionStorage` and done on the next page, as the board does for its
  views.
- **The "press Start then Stop Pirate" advice in §34 was wrong** while the
  captcha is unsolved — corrected there.

**10/11: `project-summary.md` and `README.md` brought up to date — not
committed; no code changed, nothing built, nothing tried on the game** — see
§35, and `improvement-plan.md` §2.AK. The summary is rewritten as an
overview of the tree at `9a03cca` (its old copy said `legacy/` existed — it
was never tracked — counted 45 bugs for the README's 40 rows, and still said
shipments had not run on the game). The README had 19 stale spots, each
measured in the code before it was changed: 14 modules missing from the
layout tree, `GM_openInTab` / `GM_xmlhttpRequest` with no caller left, four
runner outcomes where there are five, Bug Report "copies to the clipboard"
(it saves a file), the old trading port, a dropdown click "assumed to switch
town" that was measured on 25/09 not to, and the `legacy/` note. **Read
those two before the plan if you are new here**; the plan and this file stay
the round-by-round record.

**05/11, evening: Pirate — captures from a Pirate Fortress on a timer, a
captcha that stops it, and a queue that waits — committed since as `7981e7d`
(docs `9a03cca`), pushed; all of it,
with the capture points line and the fixed dialog width added later that
evening, in the 05/11 19:37 `dist/`; the first part was in the 19:09
`dist/` (the user's build, after the last source change at
19:06; grep `btnStartPirate` 1 / 1, `Pirate waits for the security word`
1 / 2); not tried on the game** — see §34, and `improvement-plan.md`
§2.AJ:

- **A Pirate group in the panel:** Start Pirate (Stop when pressed again)
  and Settings (the town whose fortress captures, and the capture level —
  level 1 by default, only the levels its fortress level allows, read
  from the fortress view itself).
- **The tool sends the capture request** the fortress's Capture button
  sends (measured from the user's network capture). The next goes out
  when the mission is over plus 10 s; the schedule survives reloads.
- **A failure** is tried again every 10 s; after 30 s, a desktop notice
  (a new checkbox, "Pirate capture failed", ticked by Start Pirate) and
  Pirate stops.
- **A captcha** (a form with `captchaNeeded=1` — its shape from HTML the
  user pasted): the notice at once, Pirate stops, the fortress is opened
  for the word to be typed, and **the Transport/Build queue and the
  keep-alive reload wait until Start Pirate**. Nothing reads or answers
  the word.
- **The token race:** a capture waits while a town switch is landing or
  the runner is in a task; the runner waits while a capture is out.
- Crawl gains **Pirate**; Bug Report carries the last three failed
  captures. Two new files, `features/pirate.ts` and its test, created
  with the user's agreement.

**05/11: Crawl Wine writes every town, a cross-account wine split tool,
and Import in Auto Wine Settings — committed since as `8bf7308` (docs
`7816bdf`), pushed; in the 05/11 19:09 `dist/` (grep `made by
tools/wine-transport.js` 2 / 2); not tried on the game** — see §33, and
`improvement-plan.md` §2.AI. Three requests in one day:

- **Crawl Wine missed towns.** The file held only the towns Auto Wine
  would ship to; it now holds **every town of the account but the
  source**, `consume` net of the island's production and `0` when not
  above 0, and finds the source as Start does (picked **after** the
  scan when none is ticked).
- **The user's `sample/dump.js` became `tools/wine-transport.js`.** It
  reads the Crawl Wine files in `tools/input-wine-transport/` and splits
  so that **every town of every account runs dry at the same moment**:
  the common target is the lowest level any account can reach, and what
  an account does not need stays at its source. It writes **one JSON file
  per account** to `tools/output-wine-transport/`. Both folders are in
  `.gitignore`.
- **Auto Wine Settings has an Import button**: it reads that file, queues
  the shipments as a wine run (whole ships), and switches Transport's
  timer on.

**02/11: a bug report shows town switches that do not land, and a
logging mechanism for them — committed since as `9cfdc97` (docs
`d643967`), pushed; in the 05/11 17:15 `dist/` (grep `ikaTownSwitchTrace`
= 1); not tried on the game** — see §32, and `improvement-plan.md` §2.AH. The switch to
M-Eretria failed four times on 30/10, and on 02/11 the game answered a
switch with no reload at all, leaving the runner in the old town while
the queue deferred round and round; the user had to switch by hand. It
cannot be reproduced at will, so nothing was changed in how switching
works. Instead: the switch log lines carry the game's `provideFeedback`
text and tags (hashes) of the `actionRequest` tokens; each switch that
does not land is kept apart from the log (`ikaTownSwitchTrace`, the
last 5) with the tool's last requests (`ikaToolRequestTrace`, 10 short
lines); Bug Report carries both. Kept short at the user's request.

**30/10: Transport Settings shows the From town's stock beside each
amount — committed since as `ba2fb35` (docs `6deabe9`), pushed; in the 30/10 10:26 `dist/` (not built in this
session, grepped); not tried on the game** — see §31, and
`improvement-plan.md` §2.AG. Each resource's stock, as Empire Overview
saved it (`***<account>***cities`, refreshed by Scan), less what the
queue already ships of it from that town: `1,234 (1,834-500-100)`. A
town the board lists but has no figure for shows `0`, not `—` (read
from the code; waiting on the user).

**29/10, evening: computer 2's bug report — Auto Build clicked Upgrade
ten laps in a row and the game refused it; the lease removed — committed
since as `94d359e` (docs `71d5379`), pushed; not built when written (the
18:32 `dist/` has the bug), in the 30/10 10:26 `dist/` (grepped); not
tried on the game** — see §30, and `improvement-plan.md` §2.AF. The notepad write just
before the click gave the session a new `actionRequest`, and the button
still carried the old one. The claim now comes before the building is
opened. The game does not allow two computers logged in at once (the
user's word), so the lease went: format `Q2`, `Q1` still read.

**29/10: the queue is copied to the game's notepad, so another computer
on the same account carries on with it — committed as `6d0c0a0` (docs
`b033eae`), pushed; in the 29/10 18:32 `dist/` (the user's build,
grepped), which has §30's upgrade bug; the lease and the claim's place
were changed in §30; not tried on the game** — see
§29, and `improvement-plan.md` §2.AE. The player's shipments and the Auto
Build list are written to the notepad (`view=avatarNotes` /
`saveAvatarNotes`) in a compact form under 200 characters. Each computer
keeps the list as last agreed (the base) and merges three ways, so a
computer coming back drops the orders another one ran, before its first
task. A shipment or upgrade is claimed in the notepad just before it is
sent or clicked; a lease in the notepad keeps two computers from running
the queue at once. Synced on page load, after Scan, and after every
change.

**26/10, later: Auto Wine picks its own source and skips towns that make
their own wine — committed as `1c41ce8` (docs `1f631d4`), pushed; in the
26/10 16:22 `dist/`; not tried on the game** — see §28, and `improvement-plan.md` §2.AD. With no Sender
ticked, Start (after its scan), Save and Crawl Wine tick the town making
the most wine, or with none making any, the one whose stock lasts longest.
A town gets wine only when it drinks more than its island makes, and is
levelled on the difference. The town cache now records production and
projects stock net of it, and a toast names the towns left out for making
their own wine.

**26/10: two bug reports, and Escape folds the window — committed as
`fac13d6`; in the 26/10 13:56 `dist/`; not tried on the game** — see §27,
and `improvement-plan.md` §2.AC. Empire Overview no longer throws
`reading 'apply'` after the game's upgrade button; a shipment whose switch
to the source has not landed waits its turn instead of being dropped; the
log names each town switch's route and the server's answer. **My own
mistake in the same round** — a 10 s wait after the shipment's click back
to the town view sent one shipment eight times — is reverted, and the race
it was meant to fix is open again. The Send Resources window is always on
screen: Escape and the menu entry fold it, the × is gone.

**22/10, later still: the Send Resources panel's groups collapse — committed
later as `e7f2acb` (docs `455047d`); in the 22/10 `dist/`; not tried on the
game** — see §26, and
`improvement-plan.md` §2.AB. A click on a group's title folds it away and
back, and a ▾/▸ button in the header folds the whole window to its title
bar; both are remembered across loads.

**22/10, later: Crawl Building became Crawl — committed later as `e7f2acb`
(docs `455047d`); in the 22/10 `dist/`; not tried on the game** — see §25, and `improvement-plan.md` §2.AA.
The panel's button opens a dialog with **one radio button per crawl** (first
built with checkboxes; changed at the user's request, see the end of §25):
**Building**
(the old crawl) and **Wine**, which scans every town and saves Auto Wine's
receiving towns as a `const csv = \`…\`;` snippet (`account, town, stock,
consume, maxSupply`).

**22/10: three small fixes from the review's 💡 list — committed later as
`e7f2acb` (docs `455047d`); in the 22/10 `dist/` built on Linux, which holds
§23 too; not tried on the game** —
see §24, and `improvement-plan.md` §2.Z: the board's status poll publishes
the city id, so a building cell turns upgradable by itself; a runner that
is stopped and started again does not sit out an old rest; the log is
stored as text, not HTML-escaped.

**Next (25/11):** the `wineSpendings` check in §2 ("Added 25/11"): in one
town with a Wine Press, at the same moment, Crawl by id JS
`ikariam.model.wineSpendings` on the city view, and Crawl → Research — compare
with that town's `headerData.wineSpendings`. §38's six steps are still
untried. **Next (24/11) — the build was done by the user on 25/11 at 17:01;
whether the extension loads in Chrome is still unconfirmed:** `npm run build:extension` (or `npm run build`) and press
Reload on the extension's card in `chrome://extensions`; check the
extension still loads and runs. Optionally find what reformats the two
userscripts in `dist/` after the build (§39 part 2). For §38's steps, the
userscripts to install are the current 23/11 16:00 `dist/` (it replaced
the 15:40 build and holds all of §38, `349d8f3` included).
**Next (23/11):** reinstall both userscripts from the 15:40 `dist/` and
try §38's last paragraph (six steps). Send the Crawl by id files of
`ikaMationTransporterDialog` (Transport, Auto Build, Pirate Settings) so
the popup frame's header and footer widths can be measured, and a Bug
Report after a queue with several shipments (does any switch still fail
right after "Back to the town view"?). All of §38 is pushed.
**Next (21/11):** rebuild `dist/` (`npm run build` — the 11/11 10:18
build has none of §37; it does hold §36) and reinstall Send Resources; try
§37 as its last paragraph says, and §36's steps below if not done yet.
`README.md` and `project-summary.md` are behind by §36 and §37. **Next (11/11):** reinstall Send Resources from the 11/11 10:18 `dist/`
(it holds §36, grepped — §1). Press Start Auto Wine: the old captcha hold
lifts with a toast and the queue runs. On the next captcha from another
town than S-Sparta: the page reloads into S-Sparta and the fortress opens
with the form. The bug report of 11/11 also holds the town-switch records
§32 waited on — not analysed yet. **Next (10/11):** unchanged from 05/11, evening, below — nothing new to
install; the 19:37 `dist/` is still the one. `README.md` and
`project-summary.md` are current as of 10/11; `8d0293d` is the one commit
without a write-up. **Next (05/11, evening):** reinstall both userscripts from the 19:37
`dist/` (it holds §33 and all of §34, the capture points line and the
fixed dialog width included — grepped, §1). Pirate → Settings: pick the
town and level, Save; Start Pirate — a capture starts at once, the log
names the next. When the game asks for the security word: a notice,
Pirate stops, the fortress opens with the form, and the queue stands;
type the word, press Capture, then Start Pirate — the queue runs again.
If Pirate stops for any other failure, Crawl → Pirate (or Bug Report) and
put the file in `sample/`: its `failedCaptures` shows what the game
answered — the first thing to read is whether a capture sent as GET is
refused. **Next (05/11):** rebuild `dist/` (the 17:15 build predates the rename
to `tools/wine-transport.js` in the UI wording) and reinstall both
userscripts. Crawl Wine in each account; check each file holds every
town but the source. Move the files from `sample/input-wine-transport/`
to `tools/input-wine-transport/`, run `node tools/wine-transport.js`,
then Import each account's file in that account, with the same Sender
ticked as at the crawl. Two questions to the user are unanswered (§33,
last part): Illidan's M_Pyrewood at `0, 0`, and stocks identical to the
unit between the 09:20 and 09:50 crawls. **Next (02/11):** rebuild `dist/` — the 30/10 10:26 build has no §32 —
and reinstall both userscripts. When a town switch does not land (the
queue sits in the old town), press Bug Report — at any time after, the
last five are kept — and put the file in `sample/`; its
`gameData.townSwitches` is what §32 waits on. Then the 30/10 list.
**Next (30/10):** reinstall both userscripts from the 30/10 10:26
`dist/` (it holds §30 and §31, grepped — §1), try §30 as its last
paragraph says, then §31. **Next (29/10, evening), done by the 30/10
build:** rebuild `dist/` from a tree holding §30 — the
18:32 build makes Auto Build click Upgrade in vain (§30) — reinstall, and
try §30 as its last paragraph says. **Next (29/10), superseded:** reinstall both userscripts from the 29/10 18:32 `dist/`
(it holds §29, grepped — §1) and try §29 as its last paragraph says; it
needs two computers, or two browsers, logged into the same account. Then
the 26/10 list below. **Next (26/10):** reinstall both userscripts from the 26/10 16:22 `dist/` (it holds
§20–§28, grepped 26/10 — §1; the 26/10 12:28 build sends a shipment over
and over, §27), try §28 as its last paragraph says, and check the queue for a leftover C-Thebes task before
starting a timer. Then the user tries §17–§27 on the game, and after a
town switch that does not land, presses Bug Report — the new
`Town switch answered` lines are what §27's open case waits on. Earlier
list, kept: the user tries §17–§26 on the game — for E, one upgrade that
starts (the cell should turn to upgrading by itself) and one the game
refuses, then Bug Report, and the file goes to `tools/output/` (it should
hold no `actionRequest=` value now); §22's own list is at its end. Load
`dist/extension` again in Chrome (§21) — with the two userscripts switched
off, or each script runs twice. Plan items P and L wait on captures; R's update channel
on the user (plan §6 question 5); V on the user's details. If something
fails on the game, press Bug Report at once and put the file in
`tools/output/` — it holds the log.

**If a page is stuck reloading**, the way out from the console (it keeps
working between loads) is
`localStorage.isAutoBuildStart = "false"; localStorage.isAutoReload = "false";`
— pressing Stop Timer can land mid-reload and not stick.

---

## 1. Where the tree stands

|             |                                                                  |
| ----------- | ---------------------------------------------------------------- |
| Branch      | `refactor`, tracking `origin/refactor`                            |
| Checkout (22/10) | **26/10:** the Linux checkout now has `node_modules/` and `dist/` (built 22/10 16:37, §1 Build); `sample/` and `tools/output/` are still absent, so the review report and the bug report files are not available here. The 22/10 note, kept: The 22/10 session ran on Linux, in `/data/Projects/dump/ikariam-tool`, with Node v20.20.2 and npm 10.8.2. That checkout has no `node_modules/`, `dist/`, `sample/` or `tools/output/` (dependencies, build output and gitignored folders), so tests, the build, the bug report files and the review report were not available there. The PowerShell and CRLF traps in §4 come from the earlier Windows checkout (`D:\Working\Ika`) |
| Pushed      | **Checked 29/11:** after `git fetch`, `origin/refactor` = `HEAD` = `64a1135`, 0 ahead / 0 behind — §41 and §42 (`3a7d2ae`, `64a1135`) pushed 28/11 at the user's request. **Checked 26/11:** after `git fetch`, `origin/refactor` = `HEAD` = `b3c960f`, 0 ahead / 0 behind — §39 and §40 (`d66a890`, `6ad3365`, `b3c960f`) were pushed outside this session; §41 is not committed. **Checked 25/11:** after `git fetch`, `origin/refactor` = `HEAD` = `07275df`, 0 ahead / 0 behind — all of §38 is pushed; §39 is not committed; §40 (later the same day, not fetched again) is not committed either. **Checked 23/11:** before §38, `origin/refactor` = `HEAD` = `44eb873`. §38's `1c62a7c` (code) and `7105b25` (docs, the new prompt) were pushed by the user (`origin/refactor` = `7105b25` at the next fetch); `349d8f3` (`+ −` right-aligned), `4560372` (the detailed write-up) and the status-line fix after it were pushed at the user's request. **Checked 21/11:** after `git fetch`, `origin/refactor` is at `44eb873` = `HEAD` (§36 pushed: `58c3da4` code, `b4e420d` docs; §37 pushed: `d9e42ac`, `44eb873`). **Checked 11/11:** `origin/refactor` is at `32300fb` = `HEAD` (§35 pushed: `cda5ff0`, `32300fb`), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 10/11:** `origin/refactor` is at `9a03cca` = `HEAD` (§34 pushed: `7981e7d` code, `9a03cca` docs), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 05/11, evening:** `origin/refactor` is at `7816bdf` = `HEAD` (§33 pushed: `8bf7308` code, `7816bdf` docs), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 05/11:** `origin/refactor` is at `8d0293d` = `HEAD` (§32 pushed: `9cfdc97` code, `d643967` docs; then `8d0293d`, 03/11, not written up), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 02/11:** `origin/refactor` is at `6deabe9` = `HEAD` (§31 pushed: `ba2fb35` code, `6deabe9` docs), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 29/10, evening:** `origin/refactor` is at `b033eae` = `HEAD` (§29 pushed: `6d0c0a0` code, `b033eae` docs), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 29/10:** `origin/refactor` is at `1f631d4` = `HEAD` (pushed by the user; §28 is `1c41ce8` code, `1f631d4` docs), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 26/10, evening:** `origin/refactor` is at `0baafe6` = `HEAD` (pushed by the user), `git rev-list --count origin/refactor..HEAD` = 0. **Checked 26/10, later:** `origin/refactor` is at `455047d`; `HEAD` is `fac13d6`, `git rev-list --count origin/refactor..HEAD` = 2 (`3dff502` docs, `fac13d6` §27) — not pushed. **Checked 26/10: `origin/refactor` is at `455047d` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0.** **Checked 22/10: `origin/refactor` is at `534f066` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0.** **Checked 17/10: `origin/refactor` is at `772a055` = `HEAD`, `git rev-list --count origin/refactor..HEAD` = 0 — everything below is pushed.** The rest is the 05/10 note, kept for the commit list: `origin/refactor` was at `066eb44` (the plan's §2.I–2.J docs), pushed by the user; §10's `1f7c0e7` and `4841fb9` are before it, so pushed too (checked with `git log origin/refactor..HEAD` on 02/10). **Seventeen local commits since, not pushed** (`git rev-list --count origin/refactor..HEAD` = 17 on 05/10, at `180fead`): §11 is `6ed66c6` + `c38dca4`, its docs `b9f1d7a`; §12 and §13 are one code commit, `4f9436c` (25 files in `src/`), and one docs commit, `3209964`; §14 is `7ed3a85` (15 files), its docs `b45f792`; §15–§17 are `32fe3ba`, their docs `ec3fdc4`; §18 is `b2e9084` and `3f8a51b` (the user's `barbarian.ts` change); §19 is `c78b49e` (32 files in `src/`, two of them new), its docs `0da427b`; §20 is `cefcc92`, §21 is `9c363f7`, their docs `e36516a`; the s303 crawl `180fead` |
| Committed 02/10 | At the user's request, in two commits as before: code and tests, then the two documents. The commit message went through a file (`git commit -F`): PowerShell 5.1 splits a here-string passed to a native command at its double quotes, and the first attempt failed with "pathspec did not match" — nothing was committed by it |
| Committed 03/10 | §14, at the user's request, the same way: `7ed3a85` (code and tests), `b45f792` (the two documents), messages through `git commit -F`. `barbarian.ts` was left out (below) |
| Committed 04/10 | At the user's request, each time asked for in that turn: §15–§17 as `32fe3ba` (code and tests) and `ec3fdc4` (the two documents); then §18 as `b2e9084`, and — the user asked for `barbarian.ts` to go in too — its change on its own as `3f8a51b`. Messages through `git commit -F`. The documents were not updated for §18 until the §19 round. §19 the same afternoon, again at the user's request: `c78b49e` (code and tests, `src/core/notifications.ts` and its test added) and `0da427b` (the two documents). In the evening, asked for in the turn after §21: `cefcc92` (§20, `render.ts` and its test), `9c363f7` (§21, `build/build-extension.mjs`), then the two documents |
| Uncommitted | **29/11: §43** — `src/send-resources/app.ts`, `app.test.ts`, `messages.ts` (`git diff --shortstat -- src`: 3 files, +137) and both documents. **28/11: nothing of ours** — §41 and §42 committed at the user's request: code and tests `3a7d2ae`, the documents in the next commit (`64a1135`); pushed later that day. **27/11: §42** — 35 files under `src` and `tools` after part 10 (`git diff --shortstat -- src tools`: +1788/−477, §41's few lines included; part 10 added `src/core/data-transfer.test.ts`, `src/empire-overview/empire.ts` and `constants.ts` to the list), the new `src/empire-overview/models/city.test.ts` (the user agreed), `README.md`, `project-summary.md` and both documents; §41 is uncommitted too. **26/11: §41** — `src/send-resources/app.ts` and `diagnostics.ts` (two comments), `app.test.ts` (+5 tests), `features/barbarian.ts` (a comment), `README.md`, `project-summary.md` and both documents. §39 and §40 below were committed since as `d66a890` / `6ad3365` / `b3c960f`. **25/11, later: §40** — `src/core/ikariam/http.ts` (`tokenInEntries` exported), `src/send-resources/app.ts` (+ `app.test.ts`), `diagnostics.ts`, `messages.ts`, `ui/dialogs.ts` (`git diff --shortstat -- src`: 6 files, +1048/−31 with the tests), and both documents; §39 below is still uncommitted too. **25/11: §39** — `build/build-extension.mjs` (`git diff --stat`: 1 file, +4: `comments: false` and its comment) and these two documents. **23/11: nothing** — the `+ −` right-alignment and the detailed write-up of §38 were committed after `7105b25` (two commits, code then docs). §38 itself is committed: `1c62a7c` (30 files under `src/`) and `7105b25` (the new `docs/prompts/review-source-workflow.md`, which the user asked for, and both documents, with §37's write-up). **21/11: §37's write-up** — both documents only; §37's code is committed (`d9e42ac`; `44eb873`: 11 files, +1633/−102, with the new `src/send-resources/features/build-queue-validation.ts`, the user agreed). §36 was committed since as `58c3da4` / `b4e420d`. `README.md` and `project-summary.md` are not updated for §36 or §37. **11/11: §36** — `src/send-resources/app.ts` (+ test), `features/pirate.ts` (+ test), `messages.ts`, `ui/panel.ts` (+ test) (`git diff --stat -- src`: 7 files, +620/−14), and both documents. `README.md` and `project-summary.md` are not updated for §36. §35 was committed since as `cda5ff0` / `32300fb`. **10/11: §35** — `README.md`, `project-summary.md`, and both documents; no code. §34 was committed since as `7981e7d` / `9a03cca`. **05/11, evening: §34** — `src/core/data-transfer.ts`, `src/core/notifications.ts`, `src/send-resources/app.ts` (+ test), `diagnostics.ts`, `messages.ts`, `navigation.ts` (+ test), `ui/dialogs.ts`, `ui/panel.ts` (+ test), two new files `src/send-resources/features/pirate.ts` and `pirate.test.ts` (the user agreed), and both documents (`git diff --stat -- src`: 11 files, +855/−11 after the capture points and the width — +749/−11 at the first write-up — the two new files not counted). `sample/1` and `sample/2` (the user's network captures, gitignored) hold a live token and other players' names; nothing of them went into the tests. §33 was committed since as `8bf7308` / `7816bdf`. **05/11: §33** — `src/send-resources/app.ts` (+ test), `features/auto-wine.ts` (+ test), `features/wine-distribution.ts`, `messages.ts`, `ui/data-transfer-ui.ts`, `ui/dialogs.ts`, `.gitignore`, a new file `tools/wine-transport.js` (asked for by the user), and both documents. `sample/dump.js` (gitignored) is kept, as the user said "copy". §32 was committed since as `9cfdc97` / `d643967`. **02/11: §32** — `src/core/ikariam/http.ts` (+ test), `src/send-resources/navigation.ts` (+ test), `src/send-resources/diagnostics.ts`, `src/send-resources/app.test.ts`, `src/core/data-transfer.ts` (+ test), and both documents. §31 was committed since as `ba2fb35` / `6deabe9`. **29/10, evening: §30** — `src/send-resources/queue-note.ts` (+ test), `app.ts` (+ test), `features/auto-build.ts` (+ test), `features/send-resources.ts` (+ test), `src/core/data-transfer.test.ts`, and both documents. **29/10: §29** (committed since as `6d0c0a0` / `b033eae`) — `src/core/ikariam/http.ts` (+ test), `src/core/task-queue.ts`, `src/core/data-transfer.ts` (+ test), `src/send-resources/app.ts` (+ test), `state.ts`, `messages.ts`, `features/send-resources.ts` (+ test), `features/auto-build.ts` (+ test), two new files (`src/send-resources/queue-note.ts`, `queue-note.test.ts` — the user asked for full tests), and both documents. Before §29 the tree was clean. **26/10, evening: §28** (committed since as `1c41ce8` / `1f631d4`) — `src/core/ikariam/model.ts` (+ test), `src/core/ikariam/selectors.ts`, `src/send-resources/app.ts` (+ test), `features/auto-wine.ts` (+ test), `messages.ts`, `town-cache.ts` (+ test), and both documents. **26/10, later:** after `fac13d6`, `git status --short` was empty; this write-up of §27 in both documents is uncommitted when written. **26/10: nothing** (`git status --short` empty). §24–§26 and the files listed in the 22/10 note were committed as `e7f2acb` (code and tests, 19 files) and `455047d` (the two documents). The 22/10 note, kept for the file list: **22/10, after §26:** §26's `src/send-resources/ui/panel.ts` (+ test), `src/core/ui/window.ts` (+ test), `src/core/messages.ts`, and §24's files — `src/core/logger.ts`, `src/core/task-queue.ts` (+ test), `src/empire-overview/models/building.ts` (+ test) — and §25's — `src/send-resources/app.ts`, `features/auto-wine.ts` (+ test), `features/building-help-crawler.ts`, `messages.ts`, `ui/dialogs.ts`, `ui/panel.ts`, `ui/data-transfer-ui.ts` (+ test) — plus `src/send-resources/app.test.ts` (both rounds) and both documents. Before §24 the tree was clean (`git status --short` empty). §23 was committed after the 17/10 note below (`21464dd` code, `534f066` docs). The user's `.gitignore` change no longer differs from `HEAD`, and `docs/So_sanh_2_script_Ikariam.md` is not on disk in the 22/10 checkout; it is listed in `.gitignore`. The 17/10 note, kept for the file list: **§23** — `src/send-resources/features/auto-wine.ts`, `auto-wine.test.ts`, `src/send-resources/ui/styles.ts`, and both documents. **§22 was committed after the next sentence was written** (`1baf274` code, `772a055` docs). The 05/10 row, kept for the file list: §22 (05/10): 55 modified files — 52 in `src/`, `build/vite.empire-overview.ts`, `project-summary.md` and both documents — and three new test files the user agreed to (`src/core/dom.test.ts`, `src/send-resources/features/summary-account.test.ts`, `src/send-resources/ui/data-transfer-ui.test.ts`). **Modified or untracked and the user's, left out of every commit:** `.gitignore`, `docs/So_sanh_2_script_Ikariam.md`. `docs/wiki/s303/` (their crawl, the source of §19's levels past 50) was committed at the user's request on 04/10 evening as `180fead` |
| Tests       | **29/11: 41 files, 1197 tests, all passing (after §43)**; **27/11: 41 files, 1192 tests, all passing (after §42 part 10)**; 1187 before part 10 — 1133 after the leaving-page test of 26/11; the 41st file is `src/empire-overview/models/city.test.ts`; **26/11: 40 files, 1132 tests, all passing (after §41)** — the 40th file is `tools/collect-dom-report.test.ts`, outside `src/`; **25/11: 40 files, 1127 tests, all passing (after §40)**; 1125 after the Page and Research crawls, 1127 after the research tracks; **24/11: `npx vitest run` 1116 passed (1116)** after §39's build change (no test touched); **40 files, 1116 tests, all passing (23/11, after §38)**; 1045 after the one-row building list, 1048 after the transport layout, 1049 after the Amount block, 1053 after Clear All, 1054 after the float fix, 1066 after Crawl by id, 1071 after its error files, 1083 after the old crawls' error files, the frame selector and Clear All by dropdown, 1094 after the review's fixes, 1095 after F4 was gated on an imported build list, 1102 after the notepad copies were named, 1107 after Empire Overview's counts, 1116 after the page-leaving mark; **40 files, 1044 tests, all passing (21/11, after §37)**; 989 after §37's dropdown, 995 after the planned level, 1026 after the queue checks, 1037 after the re-pick / hold / −, 1041 after the cross-tab mark; **40 files, 977 tests, all passing (11/11, after §36)**; 969 after §36's hold release; **40 files, 959 tests, all passing (05/11, evening, after §34's capture points and dialog width)**; 950 before those two; 941 before the captcha form was known, 947 before the queue waited on it; **39 files, 907 tests, all passing (05/11, after §33)**; 891 after §33's crawl fix; **888 at `HEAD` (`8d0293d` added 6 after §32's write-up)**; **39 files, 882 tests, all passing (02/11, after §32)**; **39 files, 871 tests, all passing (30/10, after §31)**; **39 files, 864 tests, all passing (29/10, evening, after §30)**; **39 files, 880 tests, all passing (29/10, after §29)**; **38 files, 783 tests, all passing (26/10, after §28)**; 774 before §28's two loose ends; **735 after §27**; 727 before §27's Escape change, 721 before §27; **38 files, 721 tests (22/10, after §26's window fold, on Linux)**; 715 before it; 710 after §25; 701 after §24; 699 after §23 (17/10, and again 22/10 before §24); 698 after §22; before it 35 files, 645 tests (645 after §20; 500 before §12, 515 after it, 537 after §13, 560 after §14, 567 after §15, 569 after §16's first round, 578 after §16, 583 after §17, 605 after §18 and §19's 2.6 and R, 608 after K, 627 after J, 640 after E, 641 after 2.8, 643 after the s303 levels). §11 added no test (see §11). Prettier: `core/ikariam/http.test.ts`, `send-resources/features/transport-buttons.test.ts` and `send-resources/town-cache.test.ts` are off its format at `HEAD` already — not reflowed; §19's tests appended to `http.test.ts` were formatted on their own and checked |
| Typecheck   | Clean (`tsc --noEmit` and the strict config)                      |
| Build       | **25/11: `dist/` is the user's build of 25/11 17:01:52–17:02:00** (extension 17:01:52, Send Resources userscript 17:01:56, Empire Overview 17:02:00), after the last source change (16:57:23), not in this session. Grepped userscript / extension: `ikaPageCrawl` 1 / 1, `researchTracks` 5 / 5, `noViewChange` 1 / 1; the extension holds §39 (`/**` lines 0 / 0 in `page/send-resources.js` / `page/empire-overview.js`; `empire-overview.js` 509,513 bytes, the size §39 measured). Not compared byte for byte. **This is the `dist/` to install.** Only the Send Resources bundle was built into the session's scratchpad, as a compile check (267.52 kB). **24/11: `dist/` is the user's build of 23/11 16:00** (extension 16:00:45; userscripts rewritten at 16:00:48 / 16:00:50, reformatted by prettier — §39 part 2), not rebuilt in a session. It holds `349d8f3` (`margin-left:auto` 1 / 2 in userscript / extension) and matches a HEAD build run through prettier byte for byte. **Not rebuilt for §39**: the extension still has its comments (647 `/**` lines in `page/send-resources.js`). **23/11: the user's `dist/` of 15:40 (userscripts; extension 15:39) holds all of §38** — built after the last source change (15:38:07), not in this session; grepped in `Ikariam Send Resources.user.js` / `extension/page/send-resources.js`: `isPageLeaving` 5 / 6, `forgetBuildListBase` 2 / 2, `ikaPirateCaptureOut` 2 / 2, `nameNotepadCopies` 2 / 4, `find the port", false` 1 / 1; in both Empire Overview bundles `readGameCount` 7 / 7, `ikariam?.model` 5 / 5. Not compared byte for byte. **This is the `dist/` to install.** Earlier the same day the user's 13:20 build held §38 parts 1–5 only. **21/11: not rebuilt for §37** — `dist/` is still the 11/11 10:18 build, which holds §36 but none of §37 (grep `autoBuildTown` in `Ikariam Send Resources.user.js` / `extension/page/send-resources.js`: 0 / 0); rebuild before installing. Only the Send Resources bundle was built into the session's scratchpad (`vite build … --outDir`), as a compile check. `npm run build` produces both the userscripts and the extension. `dist/` was built by the user on 01/10 at 02:23 and contains §11 (grepped: `Crawl Building` and `building-help-` in Send Resources; the new Academy figure `568954467` present and the old `582271779` gone, `winePressSavingPercent` and the time `12873600` in Empire Overview; `Math.min(50, …)` in Send Resources' `modelWineConsumption`). Earlier markers were checked in earlier builds: §2.I–2.J (`ika-send-amounts`, `ika-toast`, `blockedTypes`, `drains`, `fitTownRows`) and §10 (`ika-task-runner`, `Back to the town view`, `transporterSendAmount_`, `build.save`, `capped`). **`dist/` was rebuilt by the user on 03/10 at 22:54 from the working tree and holds §12 to §15** (grepped in Send Resources: `wine.autoRun`, `ika-move`, `ika_pendingTownSwitch`, `to spare, less than one`, `ikaWindowOpen_`, `js-ika-build-time-buff`, `translateX(-146px)`, `ikariam-bug-report`, `then cleared them`, `createPopupSource`, and no `"???"` left; in Empire Overview: `listAccount` and `entry.length === 2 && typeof entry[0] === "string" && entry[1] === null`). It was built before §15 was committed, so it matches the working tree, not a commit. **The userscripts installed in the browser were older than that 22:54 `dist/`** (§2). **Rebuilt 04/10 at 09:09 with §16** (grepped: `?view=transport&destinationCityId=`, `shipment form to close`, `was sent `, `Move up`; Empire Overview writes the month as `month = 2592e3` — the minifier's form of 2592000) — the build the user tried on the game (§17). **Rebuilt again at 09:44 with §17** (grepped: `ika-queue-scroll`, `resourceTableScroll`, and the `dialog.close` button after `build.save`). **Rebuilt 04/10 at 13:11 from the working tree, with §18 and §19** (grepped: `ika-building-level` in Send Resources; `empire_quickUpgrade`, `stockTip_stock`, `empire_syncIndicator` and Academy level 51's time `15379200` in Empire Overview; `ikaNotifications` and `ikaQuickUpgradeTrace` in both). It matched the working tree at 13:11, not a commit. **Rebuilt 04/10 at 21:21, holding §20 and §21** (grepped: `quick upgrade refresh` in `Ikariam Empire Overview -VN-.user.js` and in `extension/page/empire-overview.js`; `dist/extension/manifest.json` has `exclude_globs`). `dist/extension/` was rebuilt in this session with `npm run build:extension`, which builds the extension only; the two userscripts carry 21:21 too, so the user built them. It matched `9c363f7`. **Rebuilt 05/10 at 02:03 with `npm run build` in this session, from the working tree, holding §22** (grepped: `event subscriber` and `quick upgrade refresh` in Empire Overview, `ika_oneOffRunTypes` in Send Resources, in both the userscripts and the extension; no `GM_xmlhttpRequest` left in Empire Overview's header). It matched the working tree then, not a commit. **Rebuilt 22/10 at 16:37 on Linux, holding §23–§26** (grepped 26/10 in Send Resources: `ika-window-collapse`, `ikaPanelCollapsedGroups`, `ikaCrawl_`, `ikariam-wine`, `1250px`, `pausedUntil`, `ika_oneOffRunTypes`; in Empire Overview: `quick upgrade refresh`, `event subscriber`; `dist/extension/manifest.json` has `exclude_globs`, and `extension/page/send-resources.js` has `ika-window-collapse`). That is the current `dist/`; `HEAD` (`e7f2acb` + docs `455047d`) was committed after it — the markers above are in both, but the build was not rebuilt from the commit or compared with it byte for byte. **The installed userscripts are older** — reinstall both before trying anything; the extension has never loaded before §21. **05/11, evening, later: rebuilt at 19:37:00 (extension) and 19:37:05 (Send Resources userscript), not in this session — the user's — after the last source change (19:36:41)** (grepped in `Ikariam Send Resources.user.js` / `extension/page/send-resources.js`: `ikaPirateCapturePoints` ×3 / ×3, `ikaPirateDialogBody` ×1 / ×1, `pirateHeader` ×2 / ×3, `height:56px` ×0 / ×0). It holds all of §34. Not compared byte for byte. **This is the `dist/` to install.** **05/11, evening: rebuilt at 19:08–19:09, not in this session — the user's — after the last source change (19:06:17)** (grepped in `Ikariam Send Resources.user.js` / `extension/page/send-resources.js`: `btnStartPirate` ×1 / ×1, `ikaPirateRun` ×2 / ×2, `captchaPending` ×4 / ×5, `data:image;base64,<image>` ×1 / ×1, `Pirate waits for the security word` ×1 / ×2, `made by tools/wine-transport.js` ×2 / ×2, `made by dump.js` ×0 / ×0). It held §33 and §34 up to that point (not the capture points line or the dialog width). A first listing caught the userscript mid-build (224,586 bytes at 19:08; 249,607 at 19:09:01). Not compared byte for byte. **This is the `dist/` to install.** **05/11: rebuilt at 17:15 (userscripts) and 17:14 (extension), not in this session — the user's** (grepped in `Ikariam Send Resources.user.js` and `extension/page/send-resources.js`: `ikaTownSwitchTrace` ×1 / ×1, `wine.importFrom` ×2 / ×2, `ikariam-wine-transport` ×2 / ×2, `shipments.length === 0` ×2 in the userscript; and "made by dump.js" ×2, "made by tools/wine-transport.js" ×0). It holds §32, `8d0293d` (grep `was refused as an invalid` ×1 / ×1), and §33 up to the rename; the sources were changed last at 17:26 (the rename), so **rebuild before installing**. Not compared byte for byte. **02/11: not rebuilt for §32** — the 30/10 10:26 build has none of it (grep `ikaTownSwitchTrace` in `Ikariam Send Resources.user.js` and `extension/page/send-resources.js`: 0); rebuild before installing. **30/10: rebuilt at 10:26, not in this session — the user's — after the last source change (10:12), holding §30 and §31** (grepped in `Ikariam Send Resources.user.js`: `FORMAT_ONE` ×2, `transporterSendStock` ×1, the `stockTitle` text, and `ikaQueueNoteMachine` / `leaseHeldByOther` ×0; in `extension/page/send-resources.js`: `transporterSendStock`). It matches the working tree by time, not compared byte for byte; §31 is not committed. **This is the `dist/` to install.** **29/10, evening: not rebuilt for §30** — the 18:32 build holds §29 as committed, with its upgrade bug (grep `FORMAT_ONE` / `Q2` in `Ikariam Send Resources.user.js`: 0). **29/10: rebuilt at 18:32, not in this session — the user's — after the last source change (18:23), holding all of §29** (grepped in `Ikariam Send Resources.user.js`: `saveAvatarNotes`, `ikaQueueNoteBase`, `ikaQueueNoteMachine`, `Another computer runs this account`, `Notepad not updated before acting`, and `watchLease(true)` — the last change of the round; in `extension/page/send-resources.js`: `saveAvatarNotes`). **This was the `dist/` to install until §30; do not use it for Auto Build.** **26/10: rebuilt three times.** 12:28 (in this session, with §27's 10 s wait — **sends a shipment over and over, do not install**), 12:49 (in this session, the wait removed), and **13:56, not built in this session — the user's, presumably — holding all of §27** (grepped in `Ikariam Send Resources.user.js` and `extension/page/send-resources.js`: `alwaysOpen`, `onCollapsedChange`, `toggleCollapsed`, `Town switch answered`, `sent through`, and `backToCity("shipment sent");` followed directly by `if (remaining <= 0) return { status: "done" };`; in both Empire Overview bundles: `typeof handler !== "function") return`). That was the `dist/` until 16:10. **Rebuilt 26/10 at 16:10 and again at 16:22 with `npm run build` in this session, from the working tree, holding §28** (grepped in `Ikariam Send Resources.user.js` and `extension/page/send-resources.js`: `makes the most wine`, `holds the most hours of it`, `so they get none`, `td.resource.wine span.production`, `Math.max(entry.stock, entry.capacity)`, `entry.consume - (entry.production`; and still `alwaysOpen`, `Town switch answered`; in Empire Overview `event subscriber`, `quick upgrade refresh`, `typeof handler !== "function") return`). It matches the working tree, not a commit. **Smaller than the 13:56 build and not explained:** Send Resources 177,252 → 165,546 bytes, Empire Overview 542,909 → 504,847 — every marker grepped is present; how the 13:56 build was made is not known |

What landed: the AJAX transport layer, the shared window widget, the rewritten
panel, four features (sync-towns, transport-buttons, queue-view, wine-warning),
the Transport/Build runner-conflict fix, and the wine gross/net fix. `git log`
is the authority.

**The user asks for commits and pushes explicitly, one turn at a time.** Do not
commit or push on your own initiative, and do not treat a past approval as
covering the next one.

---

## 2. Measured facts about the live game

These were measured on the real account (server `s303-en`), not inferred. They
cost several rounds each. Do not re-derive them, and do not contradict them
from memory.

- **Walking the towns costs ~2367 ms per town.** From six consecutive switches
  in a captured `ajaxTrace`: 2468 / 1953 / 2366 / 1670 / 2210 / 3537 ms. Nine
  towns ≈ 21 s.
- **One `fetchTown` AJAX call costs 328–974 ms.** Same account, same session.
- **The AJAX endpoint answers with `Content-Type: text/html` and a JSON body.**
  Never gate parsing on the header; parse the body and fail on the parse.
- **The response payload carries `actionRequest`.** The game rotates the token,
  so it is re-read from every response.
- **Fetching another town does NOT move `selectedCity`** — at least not the
  client's copy. `syncAllTowns` still records and restores the selection,
  because the measurement only proves the client side is untouched.
- **`ikariam.model` is view-scoped.** It reports `0` for the three global-menu
  counters, and those fields are not even present in `Object.keys(model)`. Read
  those three from the page header, not from the model.
- **Ship capacity on this account: 620 per merchant ship, 53,000 per
  freighter.** The game's base figures are 500 and 50,000, so anything
  hard-coded to 500 is wrong as soon as cargo research is upgraded. Use
  `ship-capacity.ts`.
- **A town whose tavern is mid-upgrade reports zero wine consumption.** Dividing
  by it yields `Infinity`; the code returns `null` and says nothing instead.
- **`model.wineSpendings` is the tavern's GROSS draw, before the Wine Press.**
  Measured: it read 933 on a town that actually spent 560, the game's tooltip
  saying the press saves 373.20/hour — exactly 40%, from a level 40 press. The
  press takes one percent per level. A comment in `town-cache.ts` asserted the
  opposite for a while; do not trust that this figure is net. Confirmed a second
  time from a full dump: W-Athens has a level 35 tavern, `wineSpendings` read
  584 = `wineUse[35]`, and with its level 40 press the board holds 350.4.
  *25/11: a fetched Town Hall answer's `headerData.wineSpendings` read NET
  of the press in six towns — two measurements disagree; see "Added 25/11"
  below and §40.*
- **The Wine Press is called `vineyard` internally.** The city view carries
  `div#position19.building.vineyard.level40`, tooltip "Wine Press (40)". It is
  only readable on the city view, so `modelWineConsumption` returns `null`
  elsewhere rather than silently reporting the gross figure.
- **The trading port's destination list is now `#js_transportPanel`.** A live
  page reads `div.transportPanel_city[data-city-id="297035"]` holding
  `a.transportPanel_actionIcon.action_transport` with
  `href="?view=transport&destinationCityId=297035"`. The old
  `ul.cities.clearfix` is gone. Nothing in `sample/` knows about this, IkaEasy
  V4 included, so there is no reference implementation to copy.
- **The town dropdown's `selectvalue` IS the city id.** `<li selectvalue="297034"
  class="ownCity"><a title="W-Athens">` — index 0 maps to 297034. That is the
  bridge from the dropdown index the tasks store to the `data-city-id` the new
  panel wants, and it makes `adjustDestinationIndex` obsolete.
- **`.constructionSite` is a reliable "this town is busy" signal**, but only
  the class is. Two captures of the same account settle it: a busy town matched
  it twice with the slot reading `position8 building constructionSite animated`;
  a free town matched nothing. The class survives opening a building, so it is
  still readable from a building view.
- **The upgrade button's `title` is NOT a signal.** It reads
  `"In building queue!"` in both states. Only the VISIBLE label differs —
  "Upgrade" when free, "In building queue!" when busy — and that is a
  translated string. Do not gate on either; use `.constructionSite`.
- **The breadcrumb and the building slots arrive in separate ajax boxes.**
  `gotoTown` resolves on the breadcrumb alone, so slots read on that instant can
  still be the previous town's. The original waited a flat 1000 ms here;
  `SCAN_SETTLE_MS` and `TOWN_SETTLE_MS` both wait 1200 ms for this.
- **`ikariam.model` carries `queueETA`, `queueVersion` and `nextETA`.** Present
  in `modelState.keys` of a live dump. Their VALUES have never been captured, so
  nothing uses them — but they are almost certainly a sturdier construction
  signal than scraping a class, and worth one capture if this comes up again.

Added 25/09. The game's own functions below were read from its live source,
pasted by the user from the console with both scripts off.

- **`model.currentResources` is keyed by trade-good ordinal, not by name.**
  `output5.json` lists its keys as `"1"`–`"4"`, `"resource"`, `"citizens"`,
  `"population"` — no `"wine"`. IkaEasy maps wine = 1, marble = 2, glass = 3,
  sulfur = 4, wood = `"resource"`. `maxResources` is keyed the same way. Only
  the keys have been captured, never the values.
- **The game keeps ONE ajax responder.** `executeAjaxRequest` with no callback
  does `null === r.ajaxResponder ? r.ajaxResponder = ikariam.getClass(ajax.Responder, e)
  : r.ajaxResponder.parseResponse(e)`. Anything that replaces that responder
  cuts the game off from every later response. Its `$.ajax` call does not set
  `global: false`, so jQuery's `ajaxSuccess` fires for it — on the PAGE's
  jQuery, not the sandbox copy.
- **`ajaxHandlerCallFromForm` posts every NAMED form element** (inputs,
  selects, buttons), with a `null` callback. `<a>` elements are not sent.
- **Changing town the game's way:** set `#js_cityIdOnChange` to the city id,
  then `ajaxHandlerCallFromForm(document.getElementById("changeCityForm"))`.
  This is what the dropdown does and what IkaEasy V4 does (`common.js`,
  `changeCity`). Confirmed live: the board's buttons now land in the right
  town this way.
- **`click()` on a dropdown `<a>` does NOT change town.** Measured: every board
  button waited out a 15 s timeout when it was tried.
- **`action=header&function=changeCurrentCity` over ajax, with a `view`,
  does not redraw the city view** when you are already on a city view. The
  dropdown and the popup move to the new town; the buildings on screen stay
  the old town's.
- **`model.updateGlobalData` updates the left city menu before the header.**
  Order in its source: the key loop (which calls `updateCurrentCityLeftMenu`
  → `cityMenu.update` for `cityLeftMenu`), then `updateCurrentCityMenu(a)`,
  which is what redraws the header counters.
- **A foreign `<li>` in `.menu_slots` stops the header from refreshing.**
  Measured by elimination: removing Send Resources' menu entry, and nothing
  else, made the header update after a manual shipment. Giving it a `slot98`
  class like the game's own entries was not enough. Empire Overview's
  `slot99` entry has not been caught doing the same, but nothing proves it is
  safe either. **Narrowed 03/10: it is the `expandable` class** — see
  "Added 03/10" below.

Added 26–27/09, from the `SClone1` account (towns W-Clone1 297124, M-Clone1
297155, S-Clone1 297348):

- **The town dropdown can carry coordinates.** With the game's "show
  coordinates" option on, each entry reads
  `<li selectvalue="297348" class="ownCity coords"><a title="[42:97]  S-Clone1">`
  — two spaces after the bracket. The breadcrumb still reads `S-Clone1`, and
  so does the name Auto Build stores. Any name taken from the dropdown's
  `title` never matches either. The model's `relatedCityData["city_<id>"].name`
  has no coordinates (they are in `coords`); reading names from there is what
  made Auto Build find the towns on this account.
- **`#js_transportPanel` sits hidden in every page, and its `.close` is the
  first `.close` in the document.** Measured from the console: the first
  `.close` is `div.transportPanel_header > .close`, and clicking it SHOWS the
  panel. Its entries are `div.transportPanel_city[data-city-id]`, the name in
  `.transportPanel_cityName` (with coordinates, `&nbsp;` after the bracket),
  and `a.action_transport` with
  `onclick="ajaxHandlerCall(this.href);return false;"`.
- **`#changeCityForm` sent from the task runner reloaded the whole page
  without landing.** The log pattern, repeated every 1–2 s: `Auto Build:
  queued N` (a page load), `Going to town M-Clone1`, then another load, still
  not in M. The page URL afterwards read
  `?view=city&cityId=…&currentCityId=…&oldBackgroundView=city&containerWidth=…&cityWorldviewScale=…`,
  which looks like the form's fields as a full navigation — inferred, not
  confirmed. Sending the same form by hand from the console "did nothing"
  according to the user, which settles nothing. WHY it reloads is unknown.
  The board's own use of the form (`switchTownWithGameForm`, to open another
  town's view) was only ever confirmed to *land in the right town*.
  **Measured 27/09: it reloads the whole page there too** — the user pressed
  a board button for another town, the page reloaded into that town, and the
  dialog never opened, because the wait that was to open it died with the old
  page. **Settled 02/10 — see "Added 02/10" below:** the reload is the
  game's answer, the page does land, and the loop was the coordinates.
- **A full page load straight to a view's URL does not open its dialog.**
  Tried by hand from S-Clone1:
  `location.assign("?view=townHall&cityId=297155&position=0")` loaded M-Clone1
  with no Town Hall dialog. So a URL is not a way to carry a view across a
  reload; the board now carries it in `sessionStorage` (§5).
- **Clicking a town name on the Empire Overview board is the original's route
  to change town**, and it did not work on this account until names stopped
  carrying coordinates. It is the first route again since 27/09; whether it
  keeps the page from reloading has NOT been seen live yet. *Since 02/10 it
  is the second route, after the form; it sends the same `changeCurrentCity`
  over ajax (`loadUrl`), so it almost certainly reloads too — not measured.*
- **A line `Auto Build: queued N upgrades` in the log is a page load** (or a
  Start button). It is logged from `start()`, so two of them seconds apart
  mean the page reloaded in between. **Since 28/09 it reads `Auto Build:
  queued N towns`**, and a load in the middle of a lap no longer logs it —
  the lap carries on instead (§10). Reloads now name their cause:
  `Back to the town view: <reason>`.

Added 30/09–01/10, from the game's Help > building details pages on
`s800-en` (raw captures in `docs/wiki/`):

- **The ikariam.fandom.com wiki is out of date.** Its cost tables (which
  `Constant.BuildingData` was built from) differ from the game in 3,795 of
  3,900 cells, many by more than 100%: the curves themselves changed, not a
  percentage. Its time formulas no longer hold either. WebFetch of the wiki
  returns HTTP 402.
- **The game's help dialog has every building's figures.** `#buildingDetail`,
  opened by `?view=buildingDetail&buildingId=N&helpId=1`; `table.building_nav`
  lists the buildings (`div.button_building.<class>`, the selected one also
  `.selected`, `buildingId` in its `onclick`); `h3.header` is the name;
  `.content` holds the description (`p`, "Requirement(s): …") and
  `table.table01` with one row per level. The 33 classes are exactly the 33
  `BuildingData` keys and the ids match. It lists **50 levels** (Palace and
  Governor's Residence 30) although the game no longer caps levels.
- **Cost columns are headed by icons, not words.** Keyed by file name (the
  host varies between `gf1`/`gf2`/`gf3.geo.gfsrv.net`): wood
  `c3527b2f694fb882563c04df6d8972.png`, wine
  `94ddfda045a8f5ced3397d791fd064.png`, marble
  `fc258b990c1a2a36c5aeb9872fc08a.png`, crystal
  `417b4059940b2ae2680c070a197d8c.png`, sulfur
  `5578a7dfa3e98124439cca4a387a61.png`, time
  `465f0358d2cb09c07cd0f5a53e38eb.png` (the user's list:
  `docs/wiki/mapping.txt`).
- **Full figures hide in two places.** A cost cell shows "1.33M" with the
  exact figure in a hidden `.tooltip`; an effect cell (warehouse capacity …)
  shows "13.15M" with the exact figure in its `title`. Time is display text
  only: exact to the second up to about level 8, then two units ("1M 22D").
- **The game's `1M` is 30 days and `1Y` is 365 days.** Measured, not assumed:
  the Academy's time fits one exact formula (from levels 2–8, shown to the
  second), and its ten month levels agree only with 30 days (2,520,000 s — what
  `core/format.ts` uses — fits 2 of 10); Chronos' Forge fits all 50 levels with
  365-day years, 5 miss with 360.
- **Reduction buildings save 1% per level "up to a maximum of 50%"** (their
  help text; the user confirmed and gave the scope, §11). The five production
  buildings add 2% per level "up to a maximum of 140%". Palace: "a total of 21
  towns".

Added 02/10, from probes the user ran in the console (§13):

- **Changing town from a city view reloads the page, by the game's design.**
  Sending `#changeCityForm` through `ajaxHandlerCallFromForm` makes one ajax
  request, `action=header&function=changeCurrentCity&…&cityId=<target>`; no
  `form.submit()`, no `submit` event. The server answers
  `["custom", ["reload", {"link": "?view=city&cityId=<target>&currentCityId=<target>", "isDevHost": 0}]]`
  (then `updateBacklink`, `popupData`, `removeIngameCounterData`,
  `ingameCounterData`, all `null`), and the page unloads ~0.3 s after the
  request. Same with both scripts off and on. After the reload the page is in
  the **target** town. Picking a town in the game's dropdown by hand reloads
  too.
- **`#changeCityForm`** is `method="post"`, `onsubmit="ajaxHandlerCallFromForm(this);return false;"`,
  with hidden fields `action=header`, `function=changeCurrentCity`,
  `actionRequest` (`#js_ChangeCityActionRequest`), `oldView`, `cityId`
  (`#js_cityIdOnChange`), `islandX`, `islandY`. With Empire Overview on,
  `window.ajaxHandlerCallFromForm` is the board's wrapper
  (`cAjaxHandlerCallFromForm`, publishes `formSubmit` then calls the game's).
- **The game's header has one counter per resource:** `#js_GlobalMenu_wood`,
  `_wine`, `_marble`, `_crystal` (the DOM's `glass`), `_sulfur` — the ids the
  board's own CSS has always targeted. The model's `currentResources` uses
  `"resource"` for wood and `1`–`4` for the rest, as the board reads it
  (`Constant.ResourceIDs`).

Added 03/10 (§14):

- **Chronos' Forge leaves 0.8 of the construction time per level.** Its help
  page's "Construction time reduction" column
  (`docs/wiki/building-help-chronosForge-35.json`) reads −20%, −36%,
  −48.8%, −59.04%, … −89.263% at level 10: exactly `1 − 0.8^level`. Not 1%
  per level, and no 50% cap, unlike the reduction buildings. The page does
  not say what it applies to. A search-result snippet of the fandom wiki's
  Patch 14.0.0 page says every building **in its own town, except itself**;
  the page itself could not be read (HTTP 402). The user confirmed that
  scope.
- **A foreign `expandable` entry in `.menu_slots` is what breaks the
  header; one without `expandable` does not.** Three one-liners the user ran
  on a city view, both scripts on (so Empire Overview's `slot99` entry was
  present), one per load, each followed by a manual shipment:
  A — `<li class="expandable slot98">` appended at the end, after `slot99`:
  header **broken**. B — `<li class="slot<li count> ikaeasy_slot">`,
  IkaEasy V4's shape (`js/utils.js`, `addToLeftMenu`), appended at the end:
  header **fine**. C — `<li class="expandable slot98">` placed BEFORE
  `slot99`: header **broken**. So neither the position nor the slot number
  matters; `expandable` does. Why Empire Overview's own `expandable slot99`
  is harmless is not known — it may be that it goes in at module
  evaluation, before the game builds its menu — and was not needed.
- **The game itself has a menu entry with no `slotNN`**: the first
  `.menu_slots > .expandable` in `tools/output/output5.json` is
  `<li class="expandable transportLauncher">` "Transport". The menu does
  not need slot numbers.
- **`slot99` comes from the original** (`legacy/Quản lý Ika Perseus -VN-
  V2.js:145`), with no comment; most likely just a number past the game's.
- **Both userscripts run at Tampermonkey's default `document-idle`**: no
  `@run-at` in either header (checked in `dist/`). Empire Overview inserts
  its menu entry at module evaluation (`debug.ts`), Send Resources inside
  `start()`.

Added 03/10, later, from the first saved bug report
(`tools/output/ikariam-bug-report-Smalldevil-2026-10-03-14-10-08.json`) and
two pasted ones (§15):

- **The game's `createPopup` is `r(e, t, o, a, n)`.** `e` the popup's id,
  `t` its title, `o` HTML or `[message, links, firstButton, secondButton]`,
  `a` the popup type — compared with `ikariam.PopupController.TYPE_BUBBLE`
  (a feedback bubble tip) and `TYPE_HEAVY` (a modal background); anything
  else is a plain popup — and `n` a class added to the root after
  `popupMessage` (`null` adds none). The numeric values of `TYPE_*` were not
  captured; IkaEasy passes `1`. Neither script wraps the function, so it can
  be read with both scripts on.
- **`[name, null]` is a normal response entry**, not a malformed one: the
  report held `["ingameCounterData", null]` (index 5 of 7) from a town
  switch, matching the 02/10 measurement of `updateBacklink`, `popupData`,
  `removeIngameCounterData` and `ingameCounterData` arriving `null`.
- **A pasted report is cut at 50,000 characters.** Both pastes of 03/10 lost
  their end — the part `gameData` sits in. That is why Bug Report saves a
  file now.
- **An Auto Build switch to M-Eretria (city id 297042) did not land, more
  than once**, and the runner threw every second instead of dropping the
  task after five. The facts and what is not known are in §6; the town did
  land later (the 14:10 report's URL is `?view=city&cityId=297042&…`, and
  `#changeCityForm` read "M-Eretria").

Added 03–04/10, from two more saved reports
(`tools/output/ikariam-bug-report-Smalldevil-2026-10-03-16-04-51.json` and
`…-16-06-58.json`; §16):

- **On the game's page `console.error` is not a function.** The 16:06 file
  holds `TypeError: console.error is not a function` x84 at
  `TaskRunner.tick` of Send Resources, one per second, in step with the
  switch errors. `console.log` works (the game's own `createPopup` calls
  it). Send Resources runs `@grant none` and so uses the page's console. Any
  bare `console.error`/`console.warn` there can throw.
- **The shipment form, as `?view=transport&destinationCityId=<id>` draws
  it** (the 16:04 file, opened for M-Corinth): `<form
  onsubmit="checkTransporterForm();return false;" id="transportForm"
  method="POST">`, hidden `action=transportOperations`,
  `function=loadTransportersWithFreight`, **`destinationCityId=297035`**,
  `islandId`, `oldView`, `position`, `avatar2Name`, `city2Name`, `type`,
  `activeTab`, `transportDisplayPrice`, `usedFreightersShips`
  (`#use_freighter_ships`), `capacity` (`#textfield_capacity`),
  `max_capacity`, `jetPropulsion` (`#textfield_jet`). Cargo fields
  `#textfield_wood` (`cargo_resource`), `#textfield_wine`
  (`cargo_tradegood1`), `_marble` (`…2`), `_glass` (`…3`), `_sulfur`
  (`…4`), each with `a.setMin`/`a.setMax` (`#slider_<name>_min/max`). Ships:
  `#textfield_premium`, `#selectedTransportersInput`
  (`normalTransportersMax`), `#selectedFreightersInput`,
  `#slider_freighters_max`, `#transporterCount`, `#freightersCount`. Submit:
  `input#submit.button.action_bubble`, value "Transport goods". A trade
  route form follows (`#tradeRouteTime`, `#js_tradeRouteButton`). **Every
  selector the old code used for the form still matches**; only the
  destination list was gone.
- **The userscripts installed in the browser were older than the 03/10
  22:54 `dist/`**: the 16:04 file still listed the panel's own buttons
  (`OWN_CONTROLS` absent) and Empire Overview still reported
  `Malformed … [name, null]` (x255), both fixed in that `dist/`. Check
  which build is installed before reading a report as evidence of a fix.
- **Another M-Eretria switch that did not land**, timed: 23:05:34 the form
  was sent; at 23:05:36 the page was in **W-Athens**, and the task threw
  every second for 30 s; at 23:06:04 it was sent again and **no reload came
  within 15 s** (`gotoTown(M-Eretria): timed out after 15000ms`). The last
  URL had **no `cityId`** (`?view=city&oldBackgroundView=city&…`). Empire
  Overview's wrapper around `ajaxHandlerCallFromForm` was ruled out: its
  only `formSubmit` subscriber returns at once, as there is no
  `ikariam["changeCityFormSubmitted"]`. The cause is still unknown.
- Two `Script error.` (uncaught, one per script) are cross-origin errors
  with no detail; nothing to act on.

Added 04/10, from the user's crawl of s303's help pages (`docs/wiki/s303/`,
28 buildings; §19), compared cell by cell with the s800 crawl in
`docs/wiki/` on the levels both list:

- **s303's help pages show upgrade times halved.** Twice s303's time equals
  s800's in **696 of 696** cells, within the rounding of the displayed text
  (one display step on each side). The server has a −50% build-time buff;
  the user knew and said so.
- **s303's help pages show costs after the account's research.** s303's
  cost is `Math.round(s800 cost × 0.86)` in **1,640 of 1,640** cells — 14% =
  Pulley 2% + Geometry 4% + Spirit Level 8%. The game rounds with
  `Math.round` (floor matched 829 cells, ceil 849). Dividing back,
  `Math.round(shown / 0.86)`, gives the original in 86% of cells and is off
  by at most 1 elsewhere. So a help page's costs are **not** base figures on
  an account with those researches; s800's were.
- **Effects and descriptions are identical** on both servers (warehouse
  capacity, scientists, tavern and museum bonuses, loading speed; every
  description text), so `maxLevel` did not move.
- Each s303 file is a 50-level window around the account's current level,
  ending between 51 (Dockyard) and 96 (Architect, Carpenter, Optician).
  Levels are contiguous; no cost cell is empty.
- The help page writes high-level times coarsely ("9Y 5M", "2M 29D"); a year
  is 365 days and a month 30 (both measured 01/10, §11).

**Read from code, NOT measured** — §19's E relies on these, and the first
Bug Report after trying it is the check:

- The game's upgrade button (`#js_buildingUpgradeButton`) carries
  `function=upgradeBuilding` in its link: the board's own click handler
  (`render.AttachClickHandlers`) reads exactly that parameter. IkaEasy's
  older `common.js` built `?action=UpgradeExistingBuilding&…` by hand; its
  newer `helper/buildingUpgrade.js` reads the button's link instead, as E
  now does.
- `["provideFeedback", [{ type, text, … }]]` with `type` 10 for success: the
  board (shipments, the game's upgrade button) and IkaEasy's transport code
  both read `type` this way. The `text` field is assumed.
- *Added 04/10 evening (§20), inferred from the user's report, not
  measured:* **the upgrade order's response carries no town buildings.**
  Sent with only the button link's parameters (no `backgroundView=city`, no
  `currentCityId`), its response did not turn the board's cell to
  upgrading, while a scan (`fetchTown`, which sends both) did. The Bug
  Report trace (`upgradeLink`, `upgradeResponse`) is what settles it.

Added 04/10, evening, later (§21), from Chrome's own error and its
documentation:

- **Chrome rejects the whole manifest over one bad match pattern.** Load
  unpacked of `dist/extension` gave `Invalid value for
  'content_scripts[0].exclude_matches[0]': Invalid host wildcard. Could not
  load manifest.` Chrome's "Match patterns" page: a `*` in the host "must
  be the first or only character, and it must be followed by a period (`.`)
  or forward slash (`/`)". `*://board.*.ikariam.gameforge.com/*` breaks
  that.
- **`exclude_globs` takes `*` anywhere** ("matches any string of any
  length, including the empty string"), is applied after `matches`, and is
  still documented for MV3 content scripts (Chrome's "Content scripts"
  page). Not yet seen loading in Chrome.

Added 05/10 (§22), read from source, not measured on the game:

- **jQuery 2.2.4's `$.Callbacks` dies on one throw.** `fire()` sets
  `firing = true`, calls the list with no try/finally, and only then clears
  it (`node_modules/jquery/dist/jquery.js`, the version the userscript
  `@require`s). After a callback throws, `fireWith` only pushes onto the
  queue (`if (!firing) fire()` is never true again): the topic is dead until
  the page reloads. Empire Overview's `events()` is built on it, so every
  subscriber is now wrapped (§22). The page's own jQuery version is not
  known.
- **The board's view parsers read the page, not the response.**
  `parsePalace`, `parseMuseum`, `parseFinances`, `parseCityMilitary`,
  `parseTavern` … read `$("#palace")` and the like. For a view the game drew
  that works; for a response a script fetched (scan, ▲) the view is not on
  the page. `parseTownHall` reads the template data and is the one parser a
  fetched response still runs.

Added 03/11 (`8d0293d`, written up 26/11 — §41), as recorded in that commit's
message and code comments (measured on the live game then, not re-measured):

- **An action moves the session token on the server; a view does not.**
  `UpgradeExistingBuilding` and the notepad's save answer with a new
  token; a view answers with the same one.
- **A request sent with an old token is answered "The last action was
  invalid"** — `provideFeedback` type **11** — and a town switch answered
  that way stays in its town with no reload. On 03/11: an "Upgrade now" on
  the board, then a town clicked on the board, gave exactly that.
- **The same switch, sent again by hand 5 s later, reloaded into the
  town**: the refusal brings the current token, and the game puts it into
  its model.

Added 25/11 (§40), from the user's crawl files of 25/11 on `s303-en`,
account Arthas Menethil (six towns, Technocracy, one Palace in
M_Strahnbrad, no Temple anywhere) — `sample/ikariam-crawl-research-…-09-46-47.json`,
`…-10-04-03.json`, `sample/ikariam-crawl-page-…-09-46-53.json`, `…-10-04-44.json`,
`…-10-08-19.json`, `…-10-09-25.json` (gitignored; by 17:12 only the last two
were still in `sample/`):

- **A town's `position` array names each building by its class first.**
  `"building":"academy"`, `"palace"`, `"palaceColony"` (Governor's
  Residence), `"townHall"`, `"buildingGround land"` for an empty slot —
  read in `sample/1`, `sample/2` and all six towns. The Palace and the
  Governor's Residence are different classes.
- **The Town Hall's template data carries the population and the whole
  satisfaction breakdown**, as `{ text }` objects:
  `js_TownHallMaxInhabitants`, `ScientistCount`, `PriestCount`, and
  `js_TownHallSatisfactionOverview…` — `BaseBoniBaseBonusValue` (196),
  `…ResearchBonusValue`, `…CapitalBonusValue`, `…GovernmentBonusValue`,
  `WineBoniTavernBonusValue`, `WineBoniServeBonusValue`,
  `CultureBoniMuseumBonusValue`, `CultureBoniTreatyBonusValue`,
  `OverpopulationMalusValue`, `CorruptionMalusValue`, and the total
  `js_TownHallHappinessLargeValue`.
- **The "+250 capital bonus" row is shown in every town but counted only in
  the capital.** Its class is `invisible` in the five towns without a
  Palace and `capital floatleft` in M_Strahnbrad; in those five the game's
  total is the sum of the rows minus 250 (Stratholme and Northrend 1 off,
  rounding). Read the class, not the text.
- **The Research Advisor answers for its open track only.** Each track is
  `?view=noViewChange&researchType=<seafaring|economy|knowledge|military|mythology>`
  (the tabs' `js_researchAdvisorChangeResearchType<N>.ajaxrequest`, the open
  one with class `active`). Asked with `templateView: "researchAdvisor"`,
  each answers with that track (`js_researchAdvisorCurrResearchType`). The
  list of researches is in `updateTemplateData.new_js_params` for a track
  switch, and in `load_js.params` for the advisor opened; both
  `currResearchType: { name: { aHref, liClass } }`, `explored` or
  `selected unexplorable red` for the next level.
- **Finances lists each town's scientist cost**: −488 for 122 scientists,
  −276 for 69 — 4 gold each with Technocracy and Letter Chute.
- **The Palace view names the form of government** ("Current Form of
  Government: Technocracy") and lists the towns.
- **`wineSpendings` — two measurements disagree.** On 26/09
  `ikariam.model.wineSpendings` read 933 = `wineUse[42]`, GROSS (above).
  On 25/11 `updateGlobalData.headerData.wineSpendings` in a fetched Town
  Hall answer was NET of the Wine Press in 6/6 towns: 153 with a level 40
  press and wine served at `wineUse[24]` = 255 (153 = 255 × 0.6); likewise
  166 / 35, 173 / 20, 130 / 40, 145 / 27, 179 / 1. Different sources and two
  months apart; nothing yet tells which explains it. If the model is net
  now, `modelWineConsumption` (`core/ikariam/model.ts`) takes the press off
  twice and Auto Wine and the town cache under-count by the press's
  percentage — not measured. ~~The board's own `inArray(wineUse)` check
  copes with either.~~ **Corrected 27/11 (review of 26/11): it does not.**
  A net figure that happens to equal an entry of the table (150 =
  `wineUse[18]`, 300 = `wineUse[26]`) is read as gross, and the board takes
  the press off a second time (`models/city.ts`, `updateCityDataFromAjax`).
  How often that happens has not been measured.
- **The Barbarian Village dialog** is `#barbarianVillage_c`; its loot is
  `ul.resources` with `li.gold`, `li.wood`, `li.wine`, `li.marble`,
  `li.glass`, `li.sulfur` (two elements carry `id="barbarianVillage"`, the
  island spot and the dialog; `#barbarianVillage ul.resources` finds the
  dialog's). Its Pillage link is
  `?view=plunder&destinationCityId=0&barbarianVillage=1&islandId=<id>`.
- **The attack form** (`#plunder_c`): `form#plunderForm`, `post`,
  `ajaxHandlerCallFromForm`; `action=transportOperations`,
  `function=attackBarbarianVillage`, `actionRequest`, `islandId`,
  `destinationCityId=0`; per unit `cargo_army_<id>` (text) and
  `cargo_army_<id>_upkeep` (hidden), a slider `slider_<id>`; ships in
  `transporter` (`#extraTransporter`); submit `#plunderbutton`;
  `#transporterCount`, `#journeyTime`. Units seen: 315 Spearman, 303
  Hoplite.
- **Abandoning a colony asks for a security word** (`#abolishCity_c`): a
  `POST` form with `action=DeleteColony`, `cityId`, a `captcha` field and
  the picture `#js_captchaImage`.

---

## 3. How this branch works, the hard way

Three rules earned by losing rounds to them.

**Instrument, don't reason, when the failure is invisible from outside the
page.** Four rounds went into a bug where the Empire Overview board recorded
everything and wrote almost none of it down. It had four independent causes and
none was visible from the console. The fix came from building `ajax-trace.ts`
and the crawler probes. When you cannot see it, build a way to see it.

**Prove a regression test fails against the old code before trusting it.** Done
for the FetchAllTowns deletion, the shipment handler, the `onResponse` wiring,
and the runner-conflict fix. A test written after the fix, that has never seen
the bug, proves nothing. Revert the fix, watch the test go red, restore.

**Verify claims about this codebase against the codebase.** A README claim in
this project was wrong ("swallowed by an outer try/catch") because it was
written from recall rather than from the file. Grep first.

**A test that passes against the old code proves nothing, even when it tests
the right thing.** The first version of the "town is already building" test put
`.constructionSite` in the DOM from the start and asserted `defer` — which the
old code also returned, because the bug was never the check, it was WHEN the
check ran. Rewriting it so the class appears 800 ms after the breadcrumb (which
is what the game does) is what made it go red. Run the revert before believing
a green test.

**When the page misbehaves silently, eliminate on the live page before reading
code.** The 25/09 header bug had no console error. Reading code produced two
plausible culprits in Empire Overview, both fixed, neither the cause. What
found it was cheap: turn one script off, then remove one injected element at a
time from the running page with a console one-liner. Ask for that first.
The same bug's second half (03/10) went the same way: a source probe for the
game's menu code was written, but three one-line insertions — each varying
one property of the entry — answered it in one round, before the probe was
needed. Elimination tells you WHICH difference matters; a source dump only
tells you where to start looking.

**Code carried over from the original scripts was written for an older game.**
The `executeAjaxRequest` and `updateGlobalData` wrappers, and `loadUrl`'s town
switch, were all line-for-line ports that had quietly stopped matching the
live game. "It is the same as the original" is not evidence that it works.

**Selectors copied from the old scripts are assumptions, not facts.** Three of
them have now been caught: `#BuildTab` (zero matches without Empire Overview),
the stale `#js_buildingUpgradeButton`, and now the whole trading port. The
crawler's probe output is the only thing that settles one. `portForm` has never
been captured at all — treat every selector in that group as unverified.
Add `.close` to the list: "the first one in the page" was the transport
panel's.

**"Confirmed on the live game" means only what was measured.** The form
route to change town was recorded as working because the board landed in the
right town; it was then made the first route for Send Resources, and it
reloaded the page in a loop. Write down what a measurement showed, not what
it suggests.

**Test on a second account.** Every bug in the 26–27/09 round came from an
account with a different game option on (coordinates) or a different layout
of buildings. The main account never showed any of them.

**The console level filter can hide `console.log`.** Twice the user pasted a
probe and got only `undefined`. Probes should RETURN their result, and put
`await` in front when they wait (`await (async () => …)()`), so the value is
printed whatever the filter says.

---

## 4. Environment traps

**Shell quoting has cost more time than any single bug.** The settled pattern:
write the patch as a `.mjs` file into the scratchpad using a _quoted_ heredoc,
then run it with `node`. Specifically avoid:

- `node -e` in bash with apostrophes or backticks in the payload — bash
  evaluates the backticks as command substitution.
- Backticks inside a JS template literal you are generating, **including inside
  CSS comments**. This has broken `transport-buttons.ts` once already.
- A heredoc whose body itself contains the terminator word, or contains heredoc
  syntax. Use the Write tool for that content instead of fighting the shell.
  **This bit again on 25/09**: a quoted heredoc full of template literals
  failed with "unexpected EOF", and the half-parsed command left an empty file
  named `({'` in the repo root (since removed). Writing the `.mjs` with the Write tool and
  only running it from bash has not failed once since.
- `child_process.execSync` inside such a script runs **cmd.exe** on this
  machine, not bash — a `grep` with `\|` in it fails there. Do the grep from
  the Bash tool instead.
- JSON as a carrier for multi-line patches mangles `\n` inside template
  literals. Put the before/after strings in a `.mjs` file, not a `.json` one.
- `String.replace` with a string pattern replaces only the **first** match.
- CRLF in the working tree defeating multi-line string matching.

**THE TWO SCRIPTS SHARE NO MODULE STATE.** Send Resources and Empire Overview
are separate bundles — two userscripts, two extension entry points — so a file
imported by both, such as `core/ikariam/http.ts`, ships as two independent
copies with two independent module scopes. Anything one script registers in a
module-level array is invisible to the other. This shipped as a real bug: the
board subscribed to `onResponse` in its copy, the scan called `fetchTown` in
the other, and nine fetched towns updated nothing. The only things the two
genuinely share are `document`, `window` and `localStorage`, so a cross-script
channel has to go through one of those — responses now travel as an
`ika:ajaxResponse` DOM event.

A test that imports both sides from one module registry will pass while the
shipped code cannot work. `vi.resetModules()` between the two imports is what
reproduces production; `http.test.ts` and `startup.test.ts` both do it now.

**vitest specifics:**

- `vi.resetModules()` does **not** remove listeners already attached to
  `document`, which happy-dom shares across a test file. `app.test.ts` works
  around this by mocking `./ui/actions` and capturing the handler map instead of
  installing the real click dispatcher.
- A file-level `vi.useFakeTimers()` silently stalls anything waiting on a real
  delay — it hung the `fetchTown` throttle for 20 s. `auto-build.test.ts` opts
  back out with `vi.useRealTimers()` in the fast-path `describe`.
- happy-dom has no layout engine; every `getBoundingClientRect` returns zeros.
  `alignRowToField` bails out on degenerate rectangles, and its test supplies
  rectangles by hand.
- `getTownList()` sorts by `localeCompare` when the town prefixes are not
  numeric, so `[0]` is not the town you wrote first in the fixture. Select by
  name.
- The queue runner is observable in tests as one extra live interval:
  `vi.getTimerCount()` is 3 when it is stopped and 4 when it runs.
- **The keep-alive reloads on even minutes of the clock**, and `start()`
  calls it at once (`updateCurrentAccount` → `renderSummary` →
  `keepAliveTick`). A test that counts reloads therefore passed on odd
  minutes and failed on even ones. `vi.setSystemTime` did not pin the clock
  there; `vi.useFakeTimers({ now: new Date("…T10:01:00Z") })` does. See
  "Auto Build after the queue runs dry" in `app.test.ts`.
- `git stash` / `stash pop` brings CRLF back, like `git apply` (§7). Run
  prettier on the touched files afterwards, and check the diff for reflowed
  lines that are not yours — `app.test.ts` had one.
- In bash, `sed` with `\n` in the replacement inserts a real newline and
  breaks the file. Use the Edit tool for anything but a one-token swap.
- **The revert-to-prove-red round trip without `git stash`** (settled
  28/09, used for every test in §10): copy the fixed file into the
  scratchpad, write the old version with PowerShell (LF, no BOM — so no
  CRLF comes back and prettier stays clean), run the test, then `Copy-Item`
  the fixed file back:

  ```powershell
  [IO.File]::WriteAllText("$PWD\<file>", ((git show HEAD:<file>) -join "`n") + "`n")
  ```
 For a fix mixed with other
  uncommitted work, patch just the fix out with `.Replace()` on the file's
  text instead of taking HEAD. `Out-File -Encoding utf8NoBOM` does not exist
  in Windows PowerShell 5.1.
- **The Bash tool's auto-mode classifier sometimes returns no verdict** and
  the call fails. PowerShell and the dedicated file tools kept working; use
  them rather than retrying Bash.
- **Commit messages: write them to a file and use `git commit -F <file>`.**
  In Windows PowerShell 5.1, `git commit -F - @'…'@` (or `-m` with a
  here-string) splits the text at its double quotes into separate
  arguments; git took the pieces as pathspecs and refused ("did not match
  any file(s) known to git"), committing nothing (02/10). A message file in
  the scratchpad, written with the Write tool, worked first time.
- **A red check for several fixes in one go** (used for every part of §13):
  a small PowerShell function that copies the file to the scratchpad,
  `.Replace()`s the fix out of its text, writes it back with
  `[IO.File]::WriteAllText` (LF, no BOM), runs the one test file, and copies
  the original back — then a full run at the end to confirm the restore.
  Print "PATCH DID NOT APPLY" when the replace changed nothing, so a missed
  match is never mistaken for a green test.

**Traps from the 05/10 review round (§22):**

- **A PowerShell script in the scratchpad must be ASCII.** Windows
  PowerShell 5.1 reads a `.ps1` without a BOM in the console code page; a
  `×` in a pattern became mojibake and the whole script failed to parse —
  nothing ran, nothing changed, but nothing was checked either. Likewise
  `git show HEAD:<file>` captured in PowerShell is decoded with the console
  code page: set `[Console]::OutputEncoding = [Text.Encoding]::UTF8` first,
  or the HEAD copy of a file with `Quản lý` or `→` in it is written back
  mangled. A long one-liner with `?`/`:` inside quoted replacement strings
  also failed to parse; a small Node script (`break.mjs`: patch one string,
  run one test file, restore in `finally`) was the reliable red check.
- **A board test leaves its intervals running.** `vi.resetModules()` gives
  the next test a fresh board but keeps the old one's 1 s timers, which then
  redraw a board that is gone and throw. Once subscribers were isolated,
  those throws reached the bug reporter and broke "records nothing" checks.
  `startup.test.ts` now records every `setInterval` and clears them after
  each test.
- **A red check that stays green means the test misses.** The first test
  for escaping town names on the board put `<img>` in the name and passed
  without the fix: the name sits inside `data-tooltip="…"`, where `<img>`
  makes no element. A name with a `"` (which closes the attribute) is what
  goes red.
- **`build/*.ts` show as off prettier for two reasons.**
  `build/vite.empire-overview.ts` and `build/vite.send-resources.ts` are off
  at `HEAD`; `build/shared.ts` is clean at `HEAD` but checked out with CRLF.
  Neither is from §22.

**A Chrome match pattern is not a Tampermonkey glob** (§21). The
userscripts' `@include`/`@exclude` (`build/shared.ts`) are globs and take
`*` anywhere — `board.*.…`, `gameforge.*`. The extension's `matches`,
`exclude_matches`, `host_permissions` and `web_accessible_resources` are
match patterns: `*` only at the start of the host, and none in the TLD.
One bad pattern and Chrome loads nothing. Anything with a wildcard inside
the host goes in `exclude_globs` / `include_globs`. Nothing in the repo
tests the manifest; load it in Chrome after changing `writeManifest`.

**Markdown is not in the repo's prettier scope** (`npm run format` covers only
`src/` and `build/`). Do not run prettier over `docs/` — it reflows every table
into an unrelated diff.

---

## 5. Decisions already made — do not relitigate

- **The panel is not merged into the Empire Overview board.** Merging would make
  Send Resources depend on Empire Overview again, which is exactly what the town
  cache was built to remove. A shared window widget in `src/core/ui/` serves
  both instead.
- **No EJS templater.** TypeScript and template literals already cover it.
- **No `chrome.storage` in place of `localStorage`.** It would break
  export/import and make the two builds diverge.
- **Anti-Captcha integration is not recommended and was not taken.** The captcha
  exists to stop automation; wiring in a paid solver is a different kind of
  project and risks the account. Recorded in §4.3 of the plan.
- **Transport quick-amounts are multiples of the measured cargo capacity**, not
  IkaEasy's fixed 500 / 1k / 5k / 50k. The user asked for this explicitly.
- **Transport and Build share one task runner**, and its running state is
  derived from the two feature flags rather than poked by whichever button was
  pressed last. Two switches over one interval is what made them fight.
  Since 29/09 a `retry` blocks only its own task type (see "Added 29/09
  evening"). Since 02/10 each flag also decides *what* runs: the runner
  passes over a type whose switch is off (§13).
- **Auto Wine's Start only fills the queue.** *Superseded 02/10 (§12): Start
  now runs the whole routine and switches Transport's timer on — through
  `toggleQueueRunner`, so `syncRunnerToFlags` still owns the runner. It still
  does not check for idle ships.* It does not start the runner and
  does not check for idle ships. Queueing and shipping are separate steps:
  `handleSendResource` returns `retry` while the fleet is out, so a plan made
  with every ship at sea simply waits. Refusing to queue threw the plan away and
  made the user remember to come back.
- **An upgrade is not counted as done until the slot becomes a building site.**
  Clicking the button proves nothing — the game refuses the click while the town
  is busy and says so only in the UI. The config entry stays put until
  `#position{N}` carries `constructionSite`.
- **The trading port's old markup is replaced outright, with no fallback.** A
  fallback branch nobody can exercise is dead code, not safety.
- **A handler that throws is retried, but not forever.** `maxConsecutiveErrors`
  defaults to 5, then the task is dropped like an explicit `failed`. The counter
  lives in memory so a reload clears it, and any normal return resets it.

Added 25/09:

- **Send Resources adds nothing to the game's own menus.** Its panel opens
  from a fixed button at the bottom left (`buildLauncher` in `panel.ts`). A
  menu entry is what broke the header (§2). *Superseded 03/10: an entry
  without `expandable` is safe and is back; the button is the fallback
  (§14).*
- **Empire Overview observes the game's responses; it does not replace the
  game's functions.** Responses come from the page jQuery's `ajaxSuccess`
  (`observeGameResponses` in `main.ts`). The one wrapper left around a game
  function, `model.updateGlobalData`, forwards every argument and the return
  value, and its own work cannot stop the game's.
- **Board links that open a view of another town switch town first**, through
  `#changeCityForm`, wait for the breadcrumb and for the game to go idle
  (`jQuery.active`, `#loadingPreview`) for 1200 ms, then open the view. A
  switch that never lands falls back to a full page load. A link that only
  changes town keeps its original single request.
- **Auto Wine's source keeps one hour of its own consumption**
  (`getSourceReserve`), 500 when that is unknown. The source produces wine, so
  it does not take part in the levelling. The user chose this.
- **Wine a receiver's storage cannot take stays at the source.** It is not
  handed to the other receivers; it waits for the next run. A receiver whose
  capacity is unknown is not capped. The user chose both.
- **Rounding shipments to whole ships, and wine drunk while in transit, are
  noted and deliberately not done** (`improvement-plan.md` §4.2, S and T).
- **User-facing strings live in `src/send-resources/messages.ts` and
  `src/core/messages.ts`**; Empire Overview uses its `Constant.LanguageData`
  table (`en` is its only language). New UI text goes there, not inline. Log
  lines are not user-facing and stay where they are.
- **The Empire Overview port keeps its style.** `var`, `any` and
  `/* eslint-disable */` stay in ported code; only placeholder names and dead
  code were cleaned. New code in those files uses `const`/`let`. The user
  chose this.
- **The long functions are not split** (`registerUiActions`,
  `handleSendResource`, `handleUpgradeBuilding`, `scanBuildings`). The user
  chose this; `handleSendResource` gets rewritten with the port fix anyway.
- **The backup-lock guard at the top of Empire Overview's ready handler was
  removed, not repaired.** It never matched anything (`$("backupLockTimer")`,
  no `#` or `.`), and guessing the selector could stop the script on pages
  where it has always run. Behaviour is unchanged.

Added 26–27/09, each chosen by the user:

- **Town names come from the model, not the dropdown.** `getTownNameFromList`
  reads the `<li>`'s `selectvalue` and returns `modelCityName(id)`; the
  `title` is only the fallback for a page without the model. Empire
  Overview's `switchTownWithGameForm` does the same for the name it waits
  for. The alternative, stripping `[x:y]` from the title, was offered and
  not taken.
- **`gotoTown` tries three routes in this order:** the board's town name
  (`clickBoardTownName`, the original's), then `#changeCityForm`
  (`submitChangeCityForm`), then the dropdown `<a>`. The form went first for
  one day and caused the reload loop in §2. *Superseded 02/10 (§13): form
  first, then the board, then the dropdown — the loop was the coordinates.*
- **The original's `isAutoReload` guard is back.** A drained run sets it and
  reloads; the next load clears it and neither re-queues Auto Build nor
  reloads on drain (`loadedAfterRun` in `app.ts`). The next run waits for the
  keep-alive (even minutes). The port had kept writing the flag and never
  read it.
- **Build's timer switches itself off once the saved build list is empty**
  (`hasConfiguredUpgrades`). With work still saved it stays on, as in the
  original, and retries on the keep-alive. *(29/11, §43: that happens on
  drain only, so behind Transport's shipments it never did. Build's Start
  Timer now refuses to switch on with nothing to build.)*
- **`closeGamePopup` clicks only a `.close` that is displayed** (no ancestor
  `display: none`). Taking the first `.close`, as the original did, opened
  the transport panel.

Added 27/09, each chosen by the user:

- **A board view for another town is carried across the reload in
  `sessionStorage`.** `loadUrl` saves `{cityId, mainView, params, savedAt}`
  under `ika_pendingBoardView` before `switchTownWithGameForm`;
  `ikariam.openPendingView()`, called from `main.ts` once the board's `init`
  has everything, takes it (read and remove) and opens it as a same-town
  link — the route the user confirmed opens dialogs. It opens only in the
  town it was for and within `PENDING_VIEW_MAX_AGE_MS` (30 s); anything else
  is dropped, so a stale one never opens by surprise. When the switch lands
  without a reload, the old callback opens the view and removes the record,
  so it never opens twice. A switch that times out keeps the record for the
  page its full-load fallback brings. `sessionStorage`, not `localStorage`,
  so only this tab acts on it — and it stays out of the data export's key
  table. The alternative, a full page load to the view's URL, was ruled out
  by the measurement in §2.
- **The upgrade button of another slot is waited past, not given up on.**
  `handleUpgradeBuilding` polls (`waitFor`, `UPGRADE_BUTTON_TIMEOUT_MS` =
  15 s) for a `#js_buildingUpgradeButton` whose `href` carries this slot's
  `position=`. Another slot's button is still never clicked; if only that one
  was seen by the timeout, it logs `Upgrade button still pointed at position
  X, expected Y - not clicked` and ends the town's turn (it deferred until
  28/09).

Added 28–29/09, each chosen by the user:

- **Auto Build runs in laps, like the original.** `enqueueAutoBuild` queues
  one `upgradeBuilding` task per town that has anything saved, for the
  town's first saved upgrade only. Every way a visit can fail — busy town,
  no upgrade button, a build started meanwhile, a click that never became a
  building site — ends that town's turn with `done` (`endTownTurn`), never
  `defer`; the saved list is only touched when the upgrade is confirmed. The
  lap drains the queue, the existing drain/reload guard runs, and the next
  lap comes with the keep-alive reload on even minutes. Offered alternatives
  not taken: keep one task per upgrade and only lengthen an interval; a 60 s
  cycle (it would have doubled the reloads, Transport's included).
- **A lap follows the board's order**, which the player can drag: row on
  `#BuildTab`, then dropdown index, then last. Not alphabetical as the
  original was.
- **A reload in the middle of a lap carries on with it.** `start()` queues a
  fresh lap only when no `upgradeBuilding` task is left in the stored queue.
- **The cross-tab lock is Web Locks, per account, and gates the drain too.**
  `TabLock` in `core/task-queue.ts` (next to the runner — no new file),
  named `ika-task-runner:<account>`. `startRunner` asks for it, `stopRunner`
  and the drain give it back. `TaskRunner`'s new `canRun` is checked before
  anything else in `tick`: a waiting tab sees the shared queue empty out and
  would otherwise run `onDrain` and reload. Without the API the lock grants
  at once (no protection, old behaviour).
- **A full store is striped at `current >= capacity`** (IkaEasy's threshold),
  as a new `capped` class next to the board's own `full` (red from 96%).
  Gold is left alone: its bar reuses `full` for something else.
- **`backToCity(reason)` takes a required reason** and logs it when it
  actually clicks, so every call site has to say who it is.
- **Auto Build Settings' button is Save, and Save only closes the dialog** —
  as the original's `saveAutoBuild` did. Every `+`/`-` is saved already. The
  panel's Start is the only thing that queues and starts a build run.
- **Transport Settings takes one amount per resource.** Add queues one
  `sendResource` row per filled field. Digits only (`^\d+$`); any bad field
  queues nothing and names the field.
- **`needingShip` divides by `getPerShipCapacity()`** — calibrated, 500
  until calibrated. ~~Rounding is still `Math.round`, which can come out a
  ship short; the user was told and has not asked for `Math.ceil`.~~
  *Superseded 04/10 (§16): `Math.ceil`, approved with that round's list.*

Added 29/09 evening, each chosen by the user unless marked (write-ups in
`improvement-plan.md` §2.I–2.J):

- **A `retry` blocks its own task type, not the whole queue.**
  `TaskRunner.nextTask()` runs the first task whose type is not in
  `blockedTypes` (in memory, like `busy`); a `retry` adds the type, any other
  result removes it. When every queued type is blocked the set is cleared and
  the head runs, so a shipment waiting for ships is retried every tick once
  nothing else can run. Shipments keep their place and order. Offered and not
  taken: the shipment handler returning `defer` (reorders shipments, and a
  queue of only shipments would pause 60 s a lap), and two separate queues.
- **Messages are toasts that fade by themselves, in both scripts; `confirm()`
  stays.** Send Resources uses `showToast` in `core/ui/window.ts` (no new
  file); Empire Overview uses its own `render.toastAlert`, since the two
  bundles share no module and Send Resources must not depend on the board.
  Offered and not taken: a box with an OK button, the game's `createPopup`.
- **"Warning wine" stays silent for a town whose wine is not going down**
  (`getEmptyTime` is `Infinity`): no toast, a blank cell, no colour. That
  covers both `net = 0` and `net > 0`; the original's fall-back to the time
  until the store is full is gone.
- **The board's town tabs show five towns and scroll the rest**
  (`VISIBLE_TOWN_ROWS`), header and totals sticky. The cap is measured from
  the rows, not fixed. All three town tabs, not only Resource — chosen here,
  not by the user; they were told.
- **The Transport Settings amount classes carry an `ika-send-amounts`
  prefix** instead of the user's sample names (`.resource-row` and so on), so
  they cannot collide with the game's CSS — chosen here; the user was told.

Added 30/09–01/10, each chosen by the user (§11):

- **Building figures are tables from the game, not formulas.** A formula was
  tried and fitted the Academy exactly (§11); the user stopped it and chose
  the game's own tables. Time is a table of seconds too.
- **Levels past the help page's 50 (30) are left empty** until the user finds
  a source. Costs and time read `0` there (`|| 0`), capacity and
  `basicBonus` too (added so they are not `NaN`).
- **`maxLevel` is a logical level, 0 when none.** The level at which the help
  page (text or table) says the effect stops growing; `isMaxLevel` is
  `maxLevel > 0 && level >= maxLevel`. It greys the building out as before and
  does not stop an upgrade (the cell stays clickable).
- **Costs in the table are the game's base figures; discounts are added up
  and taken off once.** Pulley 2% + Geometry 4% + Spirit Level 8% + the
  reduction building's 1% per level up to 50% — 64% at most. Rounding stays
  `Math.round`, which the user has not specified.
- **The 50% cap is one constant for both scripts**,
  `REDUCTION_BUILDING_MAX_PERCENT` in `core/ikariam/model.ts`.
- **The crawl button is temporary** and reads the page only; the player picks
  each building by hand (they chose that over the script clicking through).

Added 02/10, each chosen by the user (§12):

- **↑/↓ move one row, everywhere.** The queue view's ↓ used to send a task
  to the back (`moveToBack`, which the runner still uses for `defer`). In
  Transport Settings one row is the next *shipment*: upgrades in between keep
  their place (`moveOneStep(…, "sendResource")`).
- **Two entries of one building keep their levels in list order.** Renumbered
  after a swap they come out as before, so ↑/↓ between them does nothing.
- **There is no Manual/Auto switch.** Auto Wine's Start is the automatic
  route: scan and wait for it, Load + Save (`saveMeasuredReceivers`), queue,
  switch Transport's timer on. The step-by-step route is the settings dialog,
  whose **Save** now queues the run as well; Start Timer stays with the
  player. Several ticked sources → the source popup, on both routes.
- **A scan that refuses to run stops Start.** It refuses while either timer
  runs; Start does not switch a timer off to make room.

Added 02/10, later, each chosen by the user unless marked (§13):

- **A shipment does not sail with less than one ship's cargo, unless that is
  all the task needs.** "One ship" is the kind that would sail: one merchant
  ship (500, or the calibrated figure) while any is idle, else one freighter
  (50,000, or calibrated). Short → `defer`. Checked before navigating, with
  the ships idle then, and again at the form with the ships that will sail.
  The stock check covers all five resources, not only Auto Wine's wine.
- **0 in Transport Settings means none**, like an empty field.
- **Each Start Timer runs only its own task type.** The other type stays
  queued in its place; a queue holding only such tasks counts as drained.
  Build's **Start** (one lap, no timer) may run upgrades until the drain
  (`oneOffRunTypes`). The user chose "pass over, keep in place".
- **The building list reads a level, not words:** a number in the title's
  brackets is the level, anything else is 0; `constructionSite` adds one. The
  user chose the class over moving the English string.
- **A town switch is allowed to reload the page.** Routes: the form, then the
  board's name, then the dropdown — the user chose form first. A switch is
  noted in `sessionStorage` (`ika_pendingTownSwitch`) before it is sent; the
  same switch is not sent again within 30 s if the reload did not land — the
  task throws instead, and the runner drops it after five. Chosen here, as
  the guard against the loop; the user was told.

Added 03/10, each chosen by the user unless marked (§14):

- **The Send Resources window remembers open/closed, and opens on the first
  load.** `createWindow`'s `rememberOpen` + `openByDefault`; the state is
  `ikaWindowOpen_<id>` in the account store, next to the position, and like
  the position stays out of the data export. ×, Esc, Space and the corner
  button all stay, and every one of them is remembered.
  **Superseded 26/10 (§27), the user's choice:** the window is always on
  screen — `alwaysOpen`, no ×, and Escape and the menu entry fold it to its
  title bar instead of closing it.
- **Not `isSendResourceHidden`** (chosen here): the original's key would
  have been the natural one, but Send Resources' CSS uses it to hide
  `#empireBoard` (`ui/styles.ts`), so writing it on close would hide the
  Empire Overview board on the next load.
- **Send Resources' menu entry is IkaEasy-shaped**: `<li class="slot<li
  count> ika-send-menu">`, appended at the end of `.menu_slots`, NO
  `expandable` (§2, "Added 03/10"). The game's hover slide-out only applies
  to `expandable` entries, so IkaEasy's CSS does it (`menuEntryStyles` in
  `ui/panel.ts`: `width: 199px; translateX(-146px)`, `translateX(0)` on
  hover, RTL too). Shaped after the experiment that worked, chosen by the
  user. A regression test fails if `expandable` comes back.
- **The corner button stays as the fallback**, shown only on a page without
  `.menu_slots`.
- **The buff is shown as text, edited only behind ✎, saved only by ✓**
  (asked for in two steps). ✎ swaps the text for a field and the button
  for ✓; ✓ saves, removes the field and redraws. Leaving the field saves
  nothing. A refused figure keeps the field open. The table's 10 s redraw
  is skipped while a field is open; ✓ removes the field first so its own
  redraw is not skipped. ✎ and ✓ are dispatcher actions
  (`account.editBuildTimeBuff`, `account.saveBuildTimeBuff`).
- **The server's construction-time buff is typed in Send Resources' account
  table**, one field per account, in percent (36 = 36%), not in the board's
  Settings tab — so the board reads Send Resources' `listAccount` through
  `localStorage` (`accountBuildTimeBuff` in `core/storage.ts`; the key is
  `ACCOUNT_LIST_KEY`, which `KEY.listAccount` now uses). No Send Resources,
  no row or a bad figure → 0.
- **Upgrade time = `round(seconds × (1 − buff) × 0.8^forgeLevel × (1 +
  government))` × 1000**, rounded to the nearest second after all three.
  The government factor (Aristocracy −20%) is kept — asked and chosen. The
  Forge counts in its own town only and never for its own upgrade.
- **The buff field is text, not `type="number"`** (chosen here): a number
  field turns "abc" into "", which reads as "no buff" and would silently
  wipe the stored figure.
- **The `s201`/`s202` divide-by-3 in the tooltip is untouched** — the user
  did not mention it.

Added 03/10, later, each chosen by the user unless marked (§15):

- **Bug Report always saves a JSON file, never the clipboard**, even with
  no bug recorded, through the existing `downloadJson`. File name
  `ikariam-bug-report-<account>-<UTC time>.json` (`timestampedFilename` with
  a prefix). `ikaBugReport()` in the console returns the same full report.
- **The report carries `gameData`** — the data the plan waits on, read from
  the page at the press: `createPopupSource` and `shipmentForm` (the §2.A
  console command's fields). Each piece is read in its own `try`.
- **Saved, then cleared.** The user was asked "clear first, then save" (the
  file would never hold a bug) against "save, then clear", and chose the
  second.
- **`visibleControls` leaves out this script's own controls** (its window,
  launcher and settings dialogs — `OWN_CONTROLS` in `diagnostics.ts`).
- **`createPopup(…, null, null)`**: a plain popup, no extra class — the
  original's `"???"` matched no type and `"class"` styled nothing.
- **Empire Overview skips `[string, null]` without a bug record**; any other
  bad shape is still recorded.
- **Offered and not taken (yet):** dropping the seconds from the "did not
  land" message so repeats aggregate; attaching the last ~200 log lines to
  Bug Report; a Clear Bugs button (made moot by save-then-clear). *The
  first two were taken on 03–04/10 (§16).*

Added 03–04/10, each chosen by the user unless marked (§16):

- **No bare `console.error`/`console.warn` in core or Send Resources.**
  `writeToConsole(level, …args)` in `core/logger.ts` calls the level if it
  is a function, else `console.log`, else nothing, and never throws;
  `logInfo` uses it too. Empire Overview (sandboxed) and the extension's
  content script keep theirs — chosen here.
- **Varying figures go to the log, not into an error message**: the "did
  not land" message is fixed text, the seconds are logged just before.
- **Bug Report carries the newest 200 log lines**, newest first, read from
  storage so they span page loads.
- **The shipment form is opened with `ajaxHandlerCall("?view=transport&destinationCityId=<id>")`**
  and filled only once its hidden `destinationCityId` holds that id (15 s).
  The city id is the dropdown entry's `selectvalue`. Calling it directly
  rather than clicking the transport panel's `a.action_transport` was
  chosen here (the same call, without depending on the panel listing the
  town); the user approved the route. `townHasPort` checks the sea slots
  without clicking; the old list code is deleted with no fallback.
- **The queue's ▶ and the status line follow `TaskRunner.currentTaskId`**
  (the running task, or the one the next tick would pick); none while the
  runner is stopped — chosen here.
- **"Warning wine" once per town until it clears** (the user's choice of
  three): `wineWarnedCityIds`, in memory, so a page load warns once again.
- **Space belongs to Empire Overview alone** (the user's choice). The Send
  Resources window opens from its menu entry and closes with × or Escape.
- **Small ones, approved as a list:** resource labels and `DURATION` in the
  dialogs, no Close button in Auto Build Settings, `needingShip` rounds up,
  a month is 30 days in both formatters. The Crawl Building button stays:
  the user still has buildings to crawl. *The Close button came back the
  same day (§17).*

Added 04/10, each chosen by the user unless marked (§17):

- **The panel's queue and Transport Settings' shipment table show at most
  ten rows (`VISIBLE_ROWS`) and scroll the rest.** Measured, not a fixed
  height (chosen here): `capVisibleRows` sets the box's `max-height` to the
  bottom of row ten, because a row's height differs between this script's
  window and the game's popup. A box that is not laid out keeps its cap;
  the queue sets it on the next redraw with the panel open. The header row
  scrolls with the rows — the user did not ask for it to stay. It lives in
  `core/dom.ts`, not reused from Empire Overview's `fitTownRows`: Send
  Resources must not depend on the board.
- **Auto Build Settings has Save and Close again**, both closing the dialog
  — this reverses §16's removal.

Added 04/10, midday, each chosen by the user unless marked (§18):

- **Auto Wine rounds a share of one ship or more down to whole ships**; a
  share under one ship still goes as it is. The capacity is the calibrated
  merchant ship (`getPerShipCapacity`).
- **Travel time is recorded per route from real shipments** (the form's
  `#loadingTime` + `#journeyTime`, keyed by city ids) and used when
  planning; a route never shipped counts zero. Not estimated from map
  distance.
- **A town whose only sea slot is a building site defers** when no form
  comes — the slot cannot tell a port being upgraded from a shipyard
  (chosen here).
- **The `barbarian.ts` change is the user's** and was committed on its own
  (`3f8a51b`).

Added 04/10, afternoon, each chosen by the user unless marked (§19):

- **Plan question 2: Phase 2 includes the board.** 2.6 first, 2.8 later,
  **2.7 only on a concrete bug** (flicker, a lost scroll position).
- **Plan question 3:** R (at least the misdirected update check) and K
  first; then O, J, E; P and L once there are captures; **F, G, I, M, N, Q
  not now**. O was then dropped too — "not needed yet" — once the user
  heard the game has its own notepad and O automates nothing.
- **2.6 is a mark, not an overlay**: ↻ in the Town header of the three
  tables, dimmed, spinning while `syncAllTowns` runs. The class goes on
  `#empireBoard`, so a table redrawn mid-sync keeps it (chosen here).
- **R: the old update check is removed, not repointed.** The `autoUpdates`
  key stays in the settings schema so stored settings still load (chosen
  here). An update channel of our own (`@updateURL`) needs the build at a
  public URL — that publishes something, so it is the user's call, and
  still open.
- **K reads the level from the building's `title`**, as the settings dialog
  does — not from the `levelNN` class cited when the item was explained
  (`building vineyard level40`) — chosen here, to share one parser with the
  dialog. The label lives in
  `features/auto-build.ts`, not a new file. The observer watches
  `document.body`, because nothing measured says the buildings sit inside
  `#container`.
- **J:** the page's `Notification` API in both builds — only while the
  game's tab is open; all four kinds, one checkbox each, **off by
  default**; announced when it happens, no "soon"; a new file
  `src/core/notifications.ts` (+ test), which the user agreed to. Events
  older than 2 minutes are not announced; a notice key is shown once across
  both scripts and every tab (chosen here).
- **E: a direct request, not a runner task**, with the game's own upgrade
  link (option (a) of three; (b) would have queued it for Auto Build). Only
  on cells the board shows as upgradable; the button stays disabled until
  the game answers. **The user asked for it to be tested thoroughly and
  checked against a Bug Report**, so every run keeps both responses
  (`ikaQuickUpgradeTrace`, the last five) and Bug Report carries them.
- **2.8: only the missing piece** — a tooltip on the stock figure — inside
  the board's own tooltip system (option (b) of three).
- **U: `Constant.BuildingData` stores original figures.** The user: s303's
  times are after its −50% buff, so ×2, "and the calculation stays as the
  current formula". Costs: the user chose ÷ 0.86 (asked separately, once
  the 14% was found), so the board does not take the research off twice.
  Levels 1–50 keep the s800 figures; only levels past them are added.

Added 04/10, evening, each chosen by the user unless marked (§20):

- **After a quick upgrade the game reports started, the board loads that
  town again** (`fetchTown`, the scan's request), rather than adding
  `backgroundView=city` + `currentCityId` to the upgrade order (unmeasured
  whether the server then sends the buildings) or waiting for a Bug Report
  first. One more request per ▲.
- **▲ stays locked until the refresh is in** (chosen here): until then the
  cell still reads as upgradable, and a second click would send a second
  order.
- **A refresh that fails does not undo the "started" toast** (chosen here):
  the upgrade did start; the failure goes to `reportBug` with `where:
  "quick upgrade refresh"`.

Added 04/10, evening, later (§21), chosen here — a plain fix, nothing to
choose between that the user was asked about:

- **The forum's host exclusion is an `exclude_globs` entry**, not dropped
  and not spelled out per language. The `/board*` path exclusion stays in
  `exclude_matches`, where it was valid. The `.de` domain still has no
  forum exclusion in the extension, as before.

Added 05/10, each chosen by the user unless marked (§22):

- **The review covered all of `src`**, by six agents, one dimension each,
  every 🔴/⚠️ checked at `file:line` before it was reported; the report is a
  new file the user asked for, `sample/review-source/review-src-2026-10-04.md`.
  Fixes went "in the proposed order": 🔴 1, 🔴 2, ⚠️ 4, ⚠️ 5, ⚠️ 11, 🔴 3,
  then the other ⚠️. The 💡 items were not part of it.
- **Every `events()` subscriber runs in its own try** and a throw goes to
  `reportBug` (chosen here, as the fix for the dead-topic bug). `sub` keeps a
  handler → wrapper map so `unsub` still works.
- **A fetched response is marked** (`FETCHED_RESPONSE`, published by
  `main.ts`) and runs only the Town Hall parser, quietly; it records its data
  on its own town and then gives `_currentCity` back, publishing no
  `cityChanged` (chosen here).
- **After a town switch a handler answers `defer`, not `retry`** — out of
  action points, no cargo field, no submit button. `retry` stays for no idle
  ships at all, which the check before the switch answers on the next page
  without switching (chosen here; written into `TaskResult`'s comment).
- **Build's one-off run is kept in `sessionStorage`** (`ika_oneOffRunTypes`,
  this tab, out of the export), restored only for a type still queued
  (chosen here).
- **A town ticked as an Auto Wine source is never "running out of wine"**
  (chosen here: it makes its own; the alternative, subtracting production,
  needs a figure the cache does not hold).
- **Import trusts nothing in the file**: each key classified again, string
  values only; values from storage escaped wherever HTML is built (chosen
  here). The "kept under the other account" toast now says what happens.
- **The board's Website and Report Bug buttons are removed** (the user's
  choice of three; Bug Report lives in the Send Resources panel).
- **The "task dropped" notification keeps the failure reason** (the user's
  choice), while its first line is now the queue's wording of the task.
- **Three new test files** (the user agreed): `core/dom.test.ts`,
  `features/summary-account.test.ts`, `ui/data-transfer-ui.test.ts`.
- **Left as they are, on purpose:** the two safe JSON storage wrappers
  (`notifications.ts`, `http.ts`) — they catch what `Store` does not; the
  `autoUpdates` settings key (§19).

Added 26/10 (§28), each chosen by the user:

- **With no Sender ticked, Auto Wine picks the source and ticks it** — the
  town making the most wine; with none making any, the one whose stock
  lasts longest at its own consumption. Start picks after its scan; Save
  and Crawl Wine pick at once; Preview picks without ticking.
- **Production comes from the board, then the town cache**; unknown counts
  as 0, so a town off a wine island is never taken for one.
- **Only a town drinking more than its island makes gets wine, levelled on
  the difference** (drinks 800, makes 500 → 300/h).

Added 29/10 (§29), each chosen by the user unless marked:

- **The queue is copied to the game's own notepad** (the user's idea), not
  to the tool's own notes (plan item O, still "not needed yet").
- **The notepad is read on page load and after Scan**, before the runner's
  first task; also 2 s after every change (chosen here, to copy new orders
  without waiting for a load).
- ~~**A lease in the notepad** keeps a second computer's runner idle for 10
  minutes after the first one last wrote it.~~ **Removed 29/10, evening
  (§30), the user's choice:** the game does not let two computers be logged
  in at once.
- **The script takes the whole notepad.** Other text is never overwritten
  except from Scan, after a `confirm`.
- **Auto Wine's shipments are not copied**; entries that do not fit stay on
  the computer that has them, with a warning.
- **Claims are made before the action** (chosen here — a write after a
  shipment dies with the page): before the shipment form opens, and ~~just
  before the Upgrade button is clicked~~ — **since §30, the user's choice,
  before the building is opened**: the write just before the click staled
  the button's token and the game refused ten upgrades in a row.
- **The token is not written into the game's model** (chosen here; the
  first plan said it would be) — `http.ts` does not apply responses to the
  game, and `upgradeBuildingNow` already sends actions with our own token.
  *Superseded 03/11 by `8d0293d`: the token the server answers with now
  goes into the model (`adoptToken`, §41).*
- **An emptied notepad resets the base** (chosen here): it never reads as
  "every order ran elsewhere". The queue is cleared in the tool, not by
  clearing the notepad.

Added 29/10, evening (§30), each chosen by the user:

- **The upgrade claim comes before the building is opened**, not "push the
  new token into the page" — the tool still writes nothing into the game's
  model. *The second half is superseded 03/11 by `8d0293d`: the token now
  goes into the page's model too (§41); the claim's place is unchanged.*
- **No lease**; the notepad's format is `Q2`, and `Q1` is still read.

Added 21/11 (§37), each chosen by the user:

- **The saved Auto Build queue is checked**, with defaults (a)–(e): only a
  finished level counts as built; checked both in the runner and in the
  dialog; any doubt keeps the entry; a town missing from the dropdown keeps
  its queue but is not run; an empty dropdown filters nothing.
- **Removing a level removes the later levels of the same building**; a
  deletion travels to the other computers through the notepad.

Added 22–23/11 (§38), each chosen by the user:

- **Transport Settings' table sits right of the form and is as tall as the
  form column**; it scrolls past that. The Amount block is at most 520 px,
  its sum cut with `…`.
- **Clear All in Auto Build Settings clears the town picked in the
  dropdown**, not the town the table shows. No confirmation, in either
  dialog.
- **Crawl by id**: HTML (the element and its CSS) or JS (code run, its
  result saved); a file always, with the error in full when a crawl cannot
  be done — the three old crawls too. **Crawl files have the session token
  taken out**, as Bug Report's do.
- **The tool's popup frame sizes to its content** in every dialog.
- **An Import of a build list does not delete entries on other
  computers** (the notepad's base for upgrades is dropped after it); an
  entry deleted elsewhere after the export can come back from an older file.
- **Pirate and the task runner each wait for the other in any tab**
  (both directions of F1).
- **Empire Overview counts drop the game's thousands separator**
  (`readGameCount`).

Added 24/11 (§39), chosen by the user:

- **The extension bundle strips every comment** (`comments: false` in
  `build/build-extension.mjs`). The code stays unminified, so a bug
  report's stack trace still reads. **The userscripts are not minified**:
  it would save 43% / 31% but leave stack traces in bug reports and crawl
  error files unreadable.

Added 25/11 (§40), each chosen by the user unless marked:

- **Crawl gets Page and Research** (the user's pick for the abandon screen,
  the attack form and the research figures). Page reads the page only;
  Research sends its own requests.
- **Page opens a box of its own**, as By id does (chosen here, on the
  advisor's point): the Crawl dialog's popup could close the very screen to
  be read.
- **Research keeps the answers raw** — their shapes were unknown — and
  **refuses while the queue runs or is busy in any tab, while a page is
  leaving, or while a Pirate capture is out** (chosen here). *Corrected
  26/11:* this said each answer rotates the token; `8d0293d` measured that
  a view does not, and nobody has measured a track switch
  (`noViewChange`). The refusal is kept as a precaution.
- **Temple per town and the Palace once** were added to Research for the
  priests and the government (chosen here, told to the user, not confirmed
  by them).
- **Every research track is asked for, the open one last** (the user chose
  it), so the advisor is left on the player's tab; with no open track known,
  none is switched (chosen here).
- **The satisfaction code is not changed.** The user first chose to add
  "+250 capital" to every town on my wrong reading; the measurement shows
  the code is right (§2, "Added 25/11").
- **L is not built:** the ships for an attack on a Barbarian Village are
  the player's call ("cần chiến thuật"). **P is dropped:** the game already
  asks for a security word.

---

## 6. What is blocked, and on what

**Open 26/10, waiting on a bug report: a town switch that does not land**
(§27). The 24/10 report's case at 20:30:39 has no explanation, nor does
"Scan, then set it again" making a stuck Transport queue send. The log now
records each switch's route and the server's answer; the next Bug Report
taken right after a switch that did not land should hold them. Also open:
the race between a shipment's `backToCity` reload and the next task's
switch — its first fix sent one shipment eight times and is reverted; a
safe one has to persist the task's result before waiting, in `TaskRunner`.
**23/11: addressed in §38 part 9** (a page-leaving mark the runner waits on,
after the handler has returned) — not yet tried on the game.

~~**Blocked on a capture, and ahead of everything else: the trading port
(§0).**~~ **Resolved in code 04/10 (§16):** the 03/10 23:04 Bug Report caught
the shipment form. What now comes first is **trying it on the game** with a
small shipment — Auto Wine and every shipment test depend on it. **Tried
04/10: "roughly ok"** (§17).

**Resolved 26/09: Auto Build "losing its queue".** On `SClone1` it was every
task failing with `Town "S-Clone1" not found` (the coordinates, §2) and being
dropped from the run queue, while the saved build list kept the entries. The
run queue is a one-off copy of that list (`enqueueAutoBuild`), so a dropped
task only comes back on the next load or Start. That design is unchanged.

**Waiting on the user's retest (29/09 build):**

- ~~**Does the board route stop the reload loop?**~~ Answered 02/10 by
  measurement (§2, "Added 02/10"): every switch reloads, the loop was the
  coordinates. The form is first again (§13). Still to see live: a lap that
  switches town through reloads without looping.
- **Does every town get its turn?** Reported 28/09 on `SClone1` (board
  order W, M, S): "only hops between two towns; the first town on the board
  is never upgraded". Found in the code, not in a log: one task per saved
  upgrade, a busy town's entries deferring round and round, and every
  keep-alive reload re-queueing from the alphabetically first town — W is
  last alphabetically. The lap rewrite (§10) removes both. **If W is still
  skipped**, the cause is something else: ask for the log around its turn
  (`Going to town W-Clone1`, or its absence). The line
  `… is already building - next town` for a town that is free points back
  at the older suspect below.
- **A free town reported as building.** §2's "breadcrumb and building slots
  arrive in separate ajax boxes": `TOWN_SETTLE_MS` (1200 ms) may be too
  short after a switch, so M is checked while S's `.constructionSite` is
  still on screen. Not measured. The probe that settles it, run from a BUSY
  town:
  `await (async () => { /* switch, then every 100 ms for 4 s record
  #js_cityBread text, !!.constructionSite, jQuery.active */ })()` — the
  version in this session's transcript used the form to switch, which is the
  first route again since 02/10. Note that the switch reloads the page, so
  the probe must record across the load (`sessionStorage`, as the 02/10
  probes did). If the slot outlives the
  breadcrumb by more than 1200 ms, wait for the game to go idle like
  `switchTownWithGameForm` does.

*Retested 04/10 by the user: "roughly ok" (§17) — the paragraph below is
kept for its specific risks.* **Also waiting on the retest:** everything in §12 to §15 (all in the
03/10 22:54 `dist/`),
everything in §10 (each round's "try on the
game" list is in the plan, §2.F–2.H), everything in the plan's §2.I–2.J
(same, at the end of each part), the board dialog for another town (§9
bug 5) and the stale upgrade button (§9 bug 6). One risk in bug 5's fix is known and
unmeasured: `openPendingView` runs the moment the board's `init` is done. If
the game is still loading then, the dialog could open and be closed by what
arrives after — the failure seen on 25/09. If the user reports a dialog that
flashes and vanishes, wait for the game to go idle first, as
`switchTownWithGameForm` does (`gameIsLoading`).

**Not started, offered and declined for now:**

- ~~B — the stale upgrade button.~~ Done 27/09, §9 bug 6.
- ~~C — who reloads.~~ Done 28/09, §10: `backToCity(reason)`.
- ~~**Why the form reloads the page** (§2).~~ Measured 02/10: the server
  answers with a `reload`; the page lands (§2, "Added 02/10").

~~**Blocked on a console probe: a left-menu entry for Send Resources.**~~
**Resolved 03/10** without the probe: three console experiments showed the
`expandable` class is the cause, and the entry is built without it (§2,
§14). The `cityMenu` probe in the plan was never run and is not needed.

~~**Blocked on the user: the names of `createPopup`'s last two
parameters.**~~ **Resolved 03/10** from the source in the first saved bug
report: `popupType` and `className` (§2, §15).

**Blocked on a log: the Auto Build town switch to M-Eretria (§15).** Two
pasted bug reports (03/10, 901 then 928 occurrences, both cut at 50,000
characters) were nearly all one error from `gotoTown`, task "Academy 12" in
M-Eretria (city id 297042): `The switch to "M-Eretria" sent Ns ago did not
land (now in "W-Athens")` — an earlier group said `"M-Syracuse"`. What is
known:

- The guard in `gotoTown` worked as written: a switch noted in
  `sessionStorage` (`ika_pendingTownSwitch`) and not landed is not sent
  again within 30 s; the task throws instead.
- **The same task id threw every second, 7–12 times or more in a row**,
  although `TaskRunner` drops a task after 5 consecutive throws
  (`maxConsecutiveErrors`). The streak lives in memory, so this means either
  the page reloaded about every second, or two runners were counting.
  Nothing in the report tells which.
- The first report's URL was `?view=city&oldBackgroundView=island&…` with
  **no `cityId`** — not the `?view=city&cityId=<target>` reload a switch
  produces (§2, "Added 02/10"); it looks like a return from the island view.
  Whether the player was clicking around is not known.
- Later the town did land: the 14:10 report's URL is
  `?view=city&cityId=297042&…` and `#changeCityForm` read "M-Eretria".
- **The message carries the seconds**, so each second made a new fingerprint
  and the 50-record buffer filled with them — older bugs were evicted and
  the reports grew past what a paste keeps.

Needed: the log around it (`Going to town …`, `Back to the town view: …`,
`This tab now runs…`, reload lines). A bug report does not carry the log
yet; both fixes (log in the report, no seconds in the message) were offered
and are waiting on the user.

**Update 03–04/10 (§16):** the runner's half is found and fixed — its own
`console.error(e)` threw on the game's page, so the streak was never
counted; it now drops the task after five throws. The message no longer
carries the seconds, and Bug Report now carries the last 200 log lines.
A second timeline is in §2 ("Added 03–04/10"): one switch landed in
W-Athens, the next produced no reload at all within 15 s. **Why the switch
does not land is still unknown**; the next report from the current build
should hold the log that tells.

**Update 04/10 (§17):** it did not come back in the user's test on the
game ("roughly ok"). The cause was never found; if it returns, the Bug
Report file now carries the log.

**Item U (29/09, the user's idea) — mostly done 01/10, §11.** It began as
"a formula instead of the tables"; the user then switched to the game's own
figures in the tables. **Still open: levels past the 50 (30) the help page
lists** — the user will find a source; do not invent one. Plan §4.2 "Ghi chú
về U". **Update 04/10 (§19):** the user crawled s303; 704 levels past 50
added, converted back to original figures. Still without figures: Chronos'
Forge, Palace, Governor's Residence, Pirate Fortress and Temple past their
listed levels, and every building past the end of its s303 window (plan
§2.U part 4). A crawl from another server needs its own factors checked on
the overlapping levels — do not assume ×2 and ÷0.86.

**Item V (01/10, the user's idea): research effects as the game computes
them.** Four points: building cost reduction (**done**, §11), scientists' gold
cost, maximum population, satisfaction. **The user will write the details of
the last three; do not start until they do.** Today's code for each, with
file and formula, is in the plan, §4.2 "Ghi chú về V". The research data
itself is only which topics are explored (`parseResearchAdvisor`), never an
effect value; the effects are all hard-coded.
**Update 25/11 (§40):** the user ran Crawl → Research instead of writing
the details. On one account the three remaining points match the game:
max population (6/6 towns, Well Construction and Utopia explored),
scientists' gold (4 each: 6 + 1 Technocracy − 3 × Letter Chute), and
satisfaction (tavern, wine served, museum, treaties, research, capital).
Not yet seen: priests (no Temple), a government malus, research levels
above 1, another form of government.

~~Two questions in §6 of the plan are unanswered and are blocking real work:~~
**Both answered 04/10** (§5, "Added 04/10, afternoon"; §19). Kept for the
record:

1. **Does Phase 2 include the Empire Overview board, or only the panel?** Items
   2.6, 2.7 and 2.8 are all board-side. The board is 10,767 lines of mechanical
   port using jQuery UI tabs; touching it is a different risk class from
   rebuilding the panel.
2. **Take all the items in §4.2 (now A–V), or a subset?** The user was asked
   to mark the ones they want. Until then E–R are not started.

**Settled 25/11 (§40):** both screens were captured; L stays the
player's and P is dropped (§5). The paragraph below is kept.
**Blocked on captures (04/10):** P — a confirmation before abandoning a
colony — needs the abandon screen (button and form); L — filling in the
ships for a Barbarian Village attack — needs that attack form. Neither has
ever been captured.

**Blocked on the user (04/10):** R's update channel — whether to publish
the build at a public URL for `@updateURL` (plan §6 question 5). V's three
remaining points — the user will write the details. *25/11: checked by
Crawl Research instead; they match on one account (§40).*

**Waiting on the user's test (05/10; updated 26/10):** everything in
§17–§26, none of it seen on the game as a round — except ▲, which the user
pressed and which led to §20. The 22/10 16:37 `dist/` holds all of it (§1;
the 05/10 02:03 build stopped at §22); reinstall first, and
let Tampermonkey take the new Empire Overview header (three grants fewer).
§22's own list is at the end of §22. And §21:
load `dist/extension` in Chrome — the extension build has never run, so
everything that is the extension's own (the content script injecting
`page/*.js`, `web_accessible_resources`) is unseen. E first, as the
user asked: one upgrade that starts (the cell should now turn to upgrading
within seconds, with no scan), one the game refuses, then Bug Report — the
file carries the game's two responses per run (`gameData.quickUpgrades`),
the evidence for the parsing E was written against without a capture, and
for §20's inferred cause.

Unblocked and ready to pick up: **nothing in the plan.** 2.7 waits for a
concrete bug; F, G, I, M, N, O, Q are "not now" by the user's choice.

---

## 7. Loose ends worth knowing

- ~~**1.4 has no recorded reasoning.**~~ Done 02/10 (§13); the reasoning is in
  the comment above `gotoTown` and in the plan's §2.L, part 5.
- **A feature can pass its tests and still not exist.** `wine-warning.ts` was
  written, tested green, and reported as done while nothing imported it — the
  bundler dropped it entirely. It is wired in now. The check that settles it is
  grepping the built output in `dist/`, not the test result.
- **vitest sometimes collects fewer files than exist, and still reports PASS.**
  Seen twice: once as 28/30 with 5 worker errors, once as a plain green
  "31 passed (31), 384 passed" when the real totals are 33 and 407. Neither was
  reproducible — chaining after `typecheck` was tried three times and did not
  trigger it. **So a green run only counts if the file total reads 34** (33
  until `game-api.test.ts` was added on 25/09). Check the count, not the colour.
- **Disproved, do not chase again:** the wrong per-town wine figures were
  **not** caused by `$.extend(true, {}, dataSetForView, entry[1])` in
  `game-api.ts` leaking the current town's numbers into every fetched town. A
  full `ikaDump()` showed each town holding its own correct figure. The real
  causes were the gross/net confusion and the dead cross-bundle bridge, both
  recorded above.
- **A dump is worth more than a hypothesis.** The `ikaDump()` that settled both
  wine bugs also disproved the theory this session had been building towards.
  `empireStore[].knownTime` spread over hours is the signature of "walked by
  hand"; timestamps within seconds of each other is the signature of "scanned".

- **`sample/` and `*.pem` are gitignored by the user** — a Chrome extension
  signing key lives there.
- **`tools/output/` is gitignored** because captures carry the account name,
  every town name and coordinate, and a live `actionRequest` token. The
  crawler's `ikaTestAjaxFetch` strips the token from the URL it stores.
- **The crawler is read-only** except for `ikaTestTownSwitch()` and
  `ikaTestAjaxFetch()`, which are hand-invoked only and never run on their own.

- **Two half-fixed things, both in `app.ts`, neither scheduled.**
  `syncRunnerToFlags` decides whether the runner runs, not what it may run — so
  Build's Start Timer works through queued shipments while Transport's button
  still reads "Start Timer". That is the third bullet of the comment above
  `syncRunnerToFlags`, listed there as fixed; only the "who starts it" half was.
  And `onDrain` calls `setAutoStart(false)` but leaves `isAutoBuildStart` true
  with its label unchanged, so after the queue empties the Build button reads
  "Stop Timer" over a stopped runner and takes two presses to restart.
  **Update 26/09:** the second half is fixed when the saved build list is
  empty (the timer turns off, §5). With work still saved the flag stays on
  on purpose, and the label then reads "Stop Timer" over a runner waiting for
  the keep-alive — which is now true, not a lie. The first half (Build's
  timer runs queued shipments) was checked on 26/09 and was NOT the cause of
  the transport panel opening. **Fixed 02/10 (§13):** `allowsType`.

- **Not yet confirmed on the live game after a rebuild (25/09):** the header
  refreshing after a manual shipment with the launcher moved out of the menu,
  and the board's dialogs staying open now that the switch waits for the game
  to go idle. Both are covered by tests; neither has been seen working live.
  The review round adds a few behaviour changes to that list — the breadcrumb
  read as text, hotkeys by physical key, and more; `improvement-plan.md` §2.D
  has the table of what to try.
- **`town-cache.test.ts`, `panel.test.ts` and `app.test.ts` were already off
  prettier's format before 25/09.** Running `prettier --write` on them reflows
  unrelated lines; format only what you added, or put the stray reflow back.
- **The line numbers the port's comments cite are right.** They count lines of
  `legacy/Quản lý Ika Perseus -VN- V2.js` (10,767 lines; line 10741 is the
  `init` retry, line 6650 is `var ikariam = {`). `sample/Quản lý Ika Perseus
  -VN-.user.js` is a slightly different copy, 10,769 lines — a review agent
  compared against that one and reported every number as stale. It was not.
- **The storage keys the scripts write are checked against the export
  table** by a test in `core/data-transfer.test.ts` — against a list written
  out in the test, so a key added to the code and not to that list is not
  caught. *Corrected 05/10 (the `src` review): this said every key, and
  Empire Overview's `ikaAjaxTrace` was in fact unclassified; it is now
  `diagnostics`, and the test lists it, the quick-upgrade trace and the two
  notification keys.*
- **Done 04/10 from the lists below (§16):** the Close button in Auto
  Build Settings is gone (*back again in §17, at the user's request*); `needingShip` rounds up; the queue's ▶ and the
  status line follow the task the runner is on; "Warning wine" toasts once
  per town until it clears; a month is 30 days in both formatters; the
  Transport Settings table shows labels and the Auto Wine dialog takes `"—"`
  and the hours from `DURATION`; Space no longer toggles both boards. What
  remains of those lists is marked inline as still open.
- **Small things left from 03–04/10** (§16): ~~the status line still reads
  "idle" when the runner's task is an upgrade (`describeCurrentTransfer`
  describes shipments only)~~ *fixed §18*. With the runner stopped there is no ▶ at all —
  chosen, but it reads differently from before. `townHasPort` accepts a
  `constructionSite` in slot 1 or 2, as the original did, though those
  slots can hold a shipyard too; a town whose only sea building is a
  shipyard under construction would open the form and time out. After the
  submit the handler waits for `#transportForm` to go away; whether the
  game removes it was not measured (the wait is bounded and never throws).
  The form capture keeps 20,000 characters of HTML, which cut the 03/10
  form short — the visible controls cover the rest.
- **Small things left from 04/10** (§17): the queue's ten-row cap is set
  on a redraw with the panel open, so a panel opened onto a long queue
  shows it uncapped for up to one status tick. The header rows of both
  tables scroll away with the rows. `core/dom.ts` has no test file of its
  own; `capVisibleRows` is tested through its two callers.
- **Small things left from 28–29/09** — *all closed:* ~~the panel's status
  line still reads "idle" while the queue head is an Auto Build task~~
  *(§18)*; ~~Auto Build Settings still has a Close button that now does
  exactly what Save does~~ *(removed §16, back at the user's request §17)*;
  ~~`needingShip` rounds with `Math.round`~~ *(`Math.ceil` since §16)*.
- **Small things left from 29/09 evening, not scheduled** (plan §2.I–2.J):
  ~~the queue view's ▶ and the panel's status line still point at the head of
  the queue~~ *(they follow `TaskRunner.currentTaskId` since §16)*. With a
  shipment still waiting, the queue never drains,
  so the next Auto Build lap has to come from the keep-alive reload and
  `start()`, not `onDrain` — not checked live (since 02/10 this holds only
  with both timers on: with Build's alone, a queue of shipments counts as
  drained, §13). ~~"Warning wine" still toasts every 5 s for a town that
  really is running dry~~ *(once per town since §16)*. The toast for
  `skippingOtherAccount` shows just before a `confirm()` and may be hidden by
  it.
- **Small things left from 30/09–01/10, not scheduled** (§11):
  ~~`core/format.ts`'s `TIME_FACTORS` makes a month 2,520,000 s (29.17 days)
  where the game's is 30 days~~ *(30 days in both formatters since §16)*.
  Discounts round with `Math.round`; one point of
  the old wiki (64 × 0.98 = 62.72 shown as 62) hints the game floors — not
  checked. A building past level 50 shows cost 0 and so reads as upgradable.
  The Crawl Building button is still in the panel. No test in the repo covers
  the time table, `isMaxLevel` or the 50% cap (checked with throwaway runs,
  §11).
- **Small things left from 02/10, not scheduled** (§13): ~~display strings
  outside §2.D's list — Transport Settings' table still shows the resource
  id (`glass`), and the Auto Wine dialog writes `"—"` and `"h"` inline~~
  *(labels and `DURATION` since §16)*. A scan that falls back to walking (model unreadable) stops at the first
  switch now that a switch reloads.
- **Small things left from 03/10, not scheduled** (§14): ~~Space toggles
  BOTH boards at once~~ *(Space is Empire Overview's alone since §16)*.
  Whether the game
  rounds construction times or floors them is not measured; `Math.round`
  was the user's "round to the second". The buff field exists only for an
  account with a row in the table (the current one gets it at startup).
  The board knows a town's Forge level only once it has that town's
  buildings. The menu entry has only been proven harmless as a console
  one-liner, not as built code; its icon
  (`cdn/all/both/minimized/transport.png`) and its slide-out CSS (which
  relies on `#container #leftMenu .slot_menu`, like IkaEasy's; `#leftMenu`
  itself has never been captured) have not been seen live.
- **Small things left from 03/10, later** (§15): the first Bug Report press
  after this build saves the old records and clears them, so only the
  second press shows fresh ones. Pressing it clears the bugs whether or not
  the player keeps the file. The shipment form capture keys on
  `#textfield_wine`; if the game renamed that field, `present` stays false
  with the form on screen — `visibleControls` would still list the new
  fields, so read those before concluding the form is absent. The Bug
  Report toast reports on both captures every time, even on pages where
  the form cannot exist.
- **Two tabs of one account take turns holding the runner lock.** The
  keep-alive reloads the holder, the waiting tab is granted the lock, and
  the reloaded page waits. Only one drives at any moment, which is the
  point; it just looks odd in the logs (`This tab now runs the task queue…`
  alternating between tabs).
- **Tests that mock `@core/logger` must keep its real exports** (`vi.mock(...,
  async (importOriginal) => ({ ...(await importOriginal()), logInfo: ... }))`).
  The data export imports the logger's storage key, and a bare mock broke nine
  app tests with a confusing "no export defined" error.
- **`git apply` of a reverted patch brings CRLF back into the working tree** and
  prettier (which defaults to LF) then fails those files. This happens on every
  revert-to-prove-the-test round trip. Run `prettier --write` on just the files
  you touched — `npm run format` would sweep five files that were already dirty
  on this branch before any of this work.
- **(04/10, §19) Not verified, written down so nobody assumes it:**
  - **`Notification` inside Tampermonkey's sandbox.** Empire Overview runs
    `@grant unsafeWindow`; whether the page's `Notification` reaches it is
    unknown. Ticking a board checkbox and getting "This browser cannot
    show notifications" would mean it does not.
  - **The arrival hook has no test** (`updateTransportComplete` in
    `models/movement.ts`): no test file covers movements, and creating one
    was not asked for.
  - **K's labels: where they sit, and whether they follow an upgrade without
    a reload.** The CSS (centred, cream badge) is a guess; the observer
    watches `document.body` because no capture shows the buildings' parent.
  - **E's response shapes** (the link format, `provideFeedback`'s `text`) —
    read from code (§2, "Added 04/10"). After a quick upgrade the game's
    header keeps the old resources until the next page change: the response
    is not applied by the game.
  - **The two scripts have no update channel at all** since R; the user has
    not decided on a public URL.
- **(04/10 evening, §20) Left as they are:**
  - ~~**`upgradeBuildingNow`'s doc comment is now wrong**~~ *Fixed 05/10
    (§22): it now says the board loads the town again itself.*
  - **`updateChangesForCityBuilding(cityId, [])` does nothing** — it acts
    only on a non-empty `changes`. The board's own handler for the game's
    upgrade button (`AttachClickHandlers` in `render.ts`) still calls it
    that way; harmless, since the game's own response carries the
    buildings. §20 removed the copy in `quickUpgrade`.
  - **The game's header still keeps the old resources after ▲**: the
    refresh goes to the board, not to the game's responder.
- **(04/10 evening, §21) The extension build has never run on the game.**
  Its manifest was refused from `e551bb8` until `9c363f7`, so every "seen
  working" in this document is the userscripts. The extension's own parts —
  `content.js` injecting `page/*.js` as `<script>` tags, the two bundles
  sharing the page without Tampermonkey's sandbox (Empire Overview runs
  `@grant unsafeWindow` as a userscript) — are untested live. Its forum
  exclusion covers `.com` only (`MATCHES` has `.de` too).
- **(05/10, §22) Left from the review**, all in
  `sample/review-source/review-src-2026-10-04.md` with `file:line`:
  - **Every 💡 item**, among them: the module's `actionRequest` always wins
    over a newer one in the model (server behaviour unmeasured);
    ~~`_statusPoll` publishes with no city id, so a cell does not turn
    upgradable by itself~~ *(fixed 22/10, §24)*; action points read
    "N/undefined" past Town Hall level 65; Auto Wine does not count wine
    already at sea; a storage write failing after a successful shipment
    re-runs it; `TabLock` swallows a rejection; ~~`start()` does not reset
    `pausedUntil`~~ *(fixed 22/10, §24)*; ~~the log is kept escaped
    (`&amp;`) through the textarea's `innerHTML`~~ *(fixed 22/10, §24)*;
    the IkaLogs setting loads a third-party script; time constants and
    magic numbers.
  - **Not verified:** that a fetched Palace/Museum view carries `changeView`
    with that name (what made 🔴 1 fire — the isolation covers it either
    way); the page's jQuery version.
  - Strings that reach the "task dropped" notification from thrown errors
    are code text, kept by the user's choice.

---

## 8. The 25/09 code-quality review round

The 25/09 code-quality review: 80 files changed and two new ones, committed as
`1983f45` (code) with this document and the plan in the commit after it. The
first 25/09 round is the six commits before those, listed in §1.

What was reviewed and why each finding was or was not fixed is
`improvement-plan.md` §2.D. By area:

| Area | What changed |
| ---- | ------------ |
| New files | `src/core/messages.ts` and `src/send-resources/messages.ts` — every user-facing string of those two areas, created with the user's approval |
| `core/` shared helpers | `parseGameNumber`, `errorMessage`, `formatInteger` and the `MS_PER_*` constants in `format.ts`; `escapeHtml` in `dom.ts`; `readAccountName` in `ikariam/globals.ts`; `empireKeyPrefix`/`EMPIRE_KEY_PATTERN` in `storage.ts`; new `SEL` entries for the change-city form and the loading indicator |
| `core/` fixes | `waitFor` keeps the predicate's last throw for its timeout message; `createWindow`'s `destroy()` removes its keydown listener; `TaskQueue` requires its key; the bug report reads the page window; `getCurrentTownName` reads text, not HTML |
| Dead code removed | `qsStrict`, `stringToNumber`, `readNumber`, `readText`, `promisify`, `formatFullTimeToDateString`, `ResponseEntry`, `parseCoords`, `empireStore`, `TaskQueue.shift/pop`, `capturePirate` and its selectors, the menu selectors, `PANEL_ID`, `registerAction`, `clearTownStats`, `wineWarningSummary`, a re-export each in `auto-wine.ts` and `diagnostics.ts`, and about 20 lines of commented-out code in Empire Overview — with their tests where they had any |
| Send Resources | strings moved to `messages.ts`; helpers above used instead of local copies; game data escaped in every dialog; hotkeys on `event.code`; CSS deduplicated; `any` casts in its tests replaced (`Object.assign(window, …)`, `vi.mocked`, `vi.stubGlobal`) |
| Empire Overview | placeholder names renamed; the 21 port headers name `legacy/Quản lý Ika Perseus -VN- V2.js`; toasts moved to `LanguageData`; `pageJQuery()` in `jquery.ts`; the town switch uses `waitFor`; the backup-lock guard removed (§5); unused imports gone |
| Tests | every logger mock keeps the real exports; `core/data-transfer.test.ts` checks every storage key is classified; `game-api.test.ts` advances timers asynchronously; 449 tests in 34 files, down from 452 because the removed functions' tests went with them |

`.gitignore` is modified and `docs/So_sanh_2_script_Ikariam.md` is untracked;
both were so before either 25/09 round — not part of this work, and left out
of every commit. *(22/10: neither shows in `git status` any more — see §1.)*

Per §7, grep `dist/` before believing a fix reached the bundle. (The note
that stood here said `dist/` predated this review; it has been rebuilt since
— see §1.)

---

## 9. The 26–28/09 round: Auto Build on a second account

Each fix had its test written first and seen red against the code before it
(§3). Bugs 1–4 are committed as `453482b` (8 files); bugs 5–6 as `24061f0`
(6 files). The plan has the same table in Vietnamese, §2.E.

Bugs 1–4:

| Reported by the user | Cause | Fix | Where |
| -------------------- | ----- | --- | ----- |
| Every Auto Build task fails `Town "S-Clone1" not found`; the run queue empties, the build list stays | The dropdown's `title` carries coordinates on this account (§2) | Names from the model by city id (`modelCityName`); the board's form switch waits for the same name | `core/ikariam/model.ts`, `send-resources/navigation.ts`, `empire-overview/game-api.ts` |
| Page reloads without end once everything is built; button stuck on "Stop Timer" | Drain reloaded, the next load re-queued nothing, drained at once and reloaded; `isAutoReload` was written but never read | Restore the original's guard; turn Build's timer off when the list is empty | `send-resources/app.ts`, `features/auto-build.ts` |
| Start Timer (Build) keeps opening the Transport panel | `closeGamePopup` clicked the first `.close`, the hidden transport panel's (§2) | Click only a displayed `.close` | `send-resources/navigation.ts` |
| Page reloads every 1–2 s, even after Stop Timer | `gotoTown` sent `#changeCityForm` first, which reloaded without landing; the flag had not actually been cleared | Board town name first, form second, dropdown last | `send-resources/navigation.ts` |

Along the way `gotoTown` gained the form route itself (it had none), and
`switchTown` was split into `clickBoardTownName` and `clickDropdownTown`.
Tests: `navigation.test.ts` (coordinates, the form, the board-first order,
`closeGamePopup`), `game-api.test.ts` (the board's switch with coordinates),
`app.test.ts` ("Auto Build after the queue runs dry", two loads in a row).

**Seen working live:** the coordinates fix (the next log upgraded towns and
emptied the build list), and the drain guard ("queue build tạm ok").
**Not seen live yet:** the transport-panel fix and the board-first switch —
the user's next reports were about other symptoms, not these.

Bugs 5–6, 27/09, committed as `24061f0`:

| Reported by the user | Cause | Fix | Where |
| -------------------- | ----- | --- | ----- |
| A board button opens the right dialog in the current town; for another town it only lands in that town | The form switch reloads the page (§2), and the wait that opens the view dies with the old page | Save the view in `sessionStorage` before switching; `openPendingView()` opens it on the new page (§5) | `empire-overview/game-api.ts`, `empire-overview/main.ts` |
| `Upgrade button points at position 4, expected 23 - ignoring`, then "not enough resources?" with enough resources | The first `#js_buildingUpgradeButton` seen was the previous building's, still on screen | Wait for the button of this slot (§5) | `send-resources/features/auto-build.ts` |

Tests: `game-api.test.ts` "a view asked for across a switch that reloads the
page" (opens after the reload, not twice, not for another town, not when
stale — red because the function did not exist, a weak red; the first one
still pins the behaviour the old code could not have), `startup.test.ts`
(boot opens a pending view — red until `main.ts` called it),
`auto-build.test.ts` (slot 5's button replaces slot 1's 700 ms after the
slot is clicked). The first version of that last test was GREEN against the
old code: its swap was timed from the start of the test, and had already
happened by the time the handler looked. Timing it from the slot click is
what made it red — §3's "run the revert before believing a green test", again.

Neither is seen live yet.

---

## 10. The 28–29/09 rounds: Auto Build laps, four plan items, two dialogs

Committed as `1f7c0e7` (docs in `4841fb9`), pushed; none seen on the live
game; `dist/` has all of it (§1). The
decisions behind each are in §5 ("Added 28–29/09"); the full write-ups, in
Vietnamese, are `improvement-plan.md` §2.F, §2.G and §2.H. Every new or
changed test was seen red against the code before it (the round trip is in
§4). 463 → 481 tests.

| Round | What | Files |
| ----- | ---- | ----- |
| §2.F Auto Build laps | One task per town, first saved upgrade, board order; `endTownTurn` instead of `defer`; a reload mid-lap carries on | `features/auto-build.ts` (+ test), `app.ts` (+ test) |
| §2.F `needingShip` | `getPerShipCapacity()` instead of 520 — **no test** (the file has none; creating one was not asked for) | `features/barbarian.ts` |
| §2.G H — cross-tab lock | `TabLock` (Web Locks), `TaskRunner` option `canRun`, `startRunner`/`stopRunner` | `core/task-queue.ts` (+ test), `app.ts` |
| §2.G D — full store | `capped` class at `current >= capacity`, striped CSS | `empire-overview/render.ts`, `helpers.ts`, `startup.test.ts` |
| §2.G 2.4 — footer counters | `… — Idle ships M + F freighters · AP N` from the header | `ui/panel.ts` (+ test), `messages.ts` |
| §2.G C — who reloads | `backToCity(reason)` at six call sites | `navigation.ts` (+ test), `app.ts`, `features/auto-build.ts`, `features/send-resources.ts`, `features/summary-account.ts` |
| §2.H Save | Auto Build Settings' "Run queue" → Save (closes the dialog); `build.enqueue` removed | `ui/dialogs.ts`, `app.ts` (+ test), `messages.ts` |
| §2.H amounts | Transport Settings: five integer fields, one queued row per filled field | `ui/dialogs.ts`, `app.ts` (+ test), `messages.ts` |

Two tests needed more than the obvious to go red or green:

- **The D test had to feed the board a response.** Setting
  `ikariam.model.currentResources` before boot does nothing: the board's
  stock comes from `updateGlobalData` responses (`events("ajaxResponse")` →
  `updateCityData`), so the test publishes one with `headerData` carrying
  the stock, as the malformed-entry test in the same file does. A town with
  no warehouse gets the town hall's 2500 as its cap.
- **The cross-tab test uses a fake `LockManager`** (`fakeLockManager` in
  `task-queue.test.ts`) that grants one holder per name and queues the rest,
  because happy-dom's `navigator.locks` is `null` — which is also why every
  other test sees the lock granted at once and was unaffected.

What to try on the game is listed at the end of each plan section. The one
that matters most: a log from `SClone1` showing each lap reaching all three
towns (§6).

---

## 11. The 30/09–01/10 round: building data from the game (plan U, V)

Committed as `6ed66c6` (the crawl button) and `c38dca4` (the data and the
cap), docs in `b9f1d7a`; not pushed; none tried on the game; `dist/` has all
of it (§1). The plan's write-up, in Vietnamese: §4.2, "Ghi chú về U" and
"Ghi chú về V". Measured facts are in §2 ("Added 30/09–01/10"), decisions in
§5.

How it went, because the route matters for whoever continues:

1. The user wanted formulas instead of the tables (U). The wiki pages the
   user saved turned out to be out of date against the game.
2. From one in-game table (Academy), exact formulas were fitted: wood
   `floor(5·L·e^(0.292757·L)) + 28` (50/50 levels), crystal
   `floor(5·L·e^(0.32156·L)) + 100` (46/46), time
   `floor(105·L·e^(k·L)) − 98`, k ≈ 0.15617. **The user stopped this and chose
   the game's tables.** The formulas are recorded in case levels past 50 ever
   need extrapolating.
3. The game's Help > building details dialog has every building. A temporary
   **Crawl Building** button (`send-resources/features/building-help-crawler.ts`,
   Data group) saves the building on screen to JSON; the user walked all 33 by
   hand and saved them to `docs/wiki/`.
4. `Constant.BuildingData` was regenerated by a script in the session's
   scratchpad (not in the repo) from those files' `contentHtml`. Only that
   block of `constants.ts` changed; the one comment in it (`//time is not
   correct`, above `marineChartArchive`) went with the old time formula.

| What | Where | Note |
| ---- | ----- | ---- |
| Costs for levels 1–50 (1–30), base figures | `constants.ts` `BuildingData.*.wood/wine/marble/glass/sulfur` | crystal is `glass`; index = current level (`[L − 1]` is the cost of level L) |
| Time as seconds per level | `BuildingData.*.time`; `getUpgradeCost` reads `time[level] \|\| 0` | was `{a, b, c, d}` and a formula |
| Effect tables | `academy.maxScientists`, `warehouse/dump.capacity`, `tavern.wineUse/basicBonus/wineBonus`, `museum.basicBonus`, `port.loadingSpeed` | each at the index the code already reads; `tavern.wineUse2` (s202) and `townHall.actionPointsMax` untouched — no game column |
| Logical `maxLevel` | reduction buildings 50, production buildings 70, palace 20, blackMarket 25, shrineOfOlympus 21, others 0 | blackMarket and shrine come from their tables (tax floor, "Blessed Cities"), not from text — the user was told |
| `isMaxLevel` | `models/building.ts` | `maxLevel > 0 && level >= maxLevel` |
| `\|\| 0` for levels past the table | `models/city.ts`: warehouse/depot capacity, museum and tavern `basicBonus` | would be `NaN` otherwise |
| 50% cap on reduction buildings | `REDUCTION_BUILDING_MAX_PERCENT` (`core/ikariam/model.ts`); `getUpgradeCost`; `modelWineConsumption`; `winePressSavingPercent` in `city.ts` (three callers) | was `level/100` with no cap, `Math.min(100, …)` in core |

**The reduction buildings' scope, from the user:** Carpenter (wood) —
building, units, ships; Architect (marble) — building; Optician (crystal) —
building, units, ships, Workshop improvements, Academy experiments; Firework
Test Area (sulfur) — building, units, ships; Wine Press (wine) — building,
units, tavern. The code computes only building costs and tavern wine; it has
no resource costs for units, ships, improvements or experiments
(`Constant.UnitData` carries `baseTime` and `baseCost` only). Adding any of
those later means applying the same cap.

**Checked, and how.** Typecheck clean; 34 files, 500 tests. The crawler was
run against `sample/wiki/town-hall.html` and its 50 rows matched the page;
the Academy file matched the fitted formula at every level. The discount was
run on a real `Building` with the new Academy data: 1.00 / 0.86 (three
researches) / 0.76 (Carpenter 10) / 0.36 (Carpenter 50) / 0.36 (Carpenter 60).
These were throwaway vitest runs from the scratchpad with their own config;
**no test was added to the repo**, and none was proven red (§3). The user did
not ask for tests.

**Two traps from this round:**

- **Vite cannot run a test file on another drive than its root** (root on
  `D:`, file on `C:` gave `Cannot find module '/@id/D:/C:/…'`). For a
  throwaway check from the scratchpad, make the scratchpad the root and import
  the repo by absolute path; `vitest/config` does not resolve from there, so
  export a plain object with `globals: true`.
- **An effect cell's short figure is not the figure.** The first crawl
  captured "11.81M" for a warehouse; the exact one was in the cell's `title`.
  The button reads it (in `6ed66c6`).

**What to try on the game:** the Build tab's tooltips and "+" marks against
the game's own upgrade costs in a town with a reduction building; a building
at or past its logical `maxLevel` (greyed, still clickable); storage totals
and tavern satisfaction unchanged for levels ≤ 50.

---

## 12. The 02/10 round: one-row ↑/↓, and Auto Wine's Start does it all

Committed as `4f9436c` together with §13 (docs in `3209964`); not pushed;
not in `dist/`; not tried on the game. The plan's write-up, in
Vietnamese, is §2.K; the decisions are in §5 ("Added 02/10"). 500 → 515
tests, typecheck and prettier clean.

| What | Where |
| ---- | ----- |
| `TaskQueue.moveOneStep(id, direction, withinType?)` | `core/task-queue.ts` |
| `moveButtons()` — the ↑/↓ pair, first ↑ and last ↓ `disabled`; `MOVE_BUTTON` tooltips; `.ika-move:disabled` | `ui/actions.ts`, `messages.ts`, `ui/styles.ts` |
| Queue view ↑/↓ (`queue.moveUp/moveDown`) | `ui/queue-view.ts`, `app.ts` |
| Transport Settings ↑/↓ (`send.moveUp/moveDown`), a sixth, empty column | `ui/dialogs.ts`, `app.ts`, `messages.ts` |
| Auto Build Settings ↑/↓ (`build.moveUp/moveDown`), `moveBuildingInQueue` | `ui/dialogs.ts`, `features/auto-build.ts`, `app.ts` |
| `scanBuildings` resolves `true` when it finished, `false` when it refused | `features/auto-build.ts` |
| `saveMeasuredReceivers` — what Load then Save would store, without the dialog | `features/auto-wine.ts` |
| Start → `wine.autoRun` (`runAutoWine`); popup → `wine.autoRunFrom`; Save → queues (`wine.queueFrom` from its popup). `wine.chooseSource` and `wine.start` are gone; `startWineRun` is `queueWineRun` | `app.ts`, `ui/panel.ts`, `ui/dialogs.ts` (`openWineSourceDialog(onChosen)`) |

**How the Start test proves the order.** `app.test.ts` mocks
`scanBuildings` (hoisted, so the same mock survives `vi.resetModules()`), and
the mock *draws the board* when called. The saved receivers can only carry
the board's figures if Load ran after the scan. Moving
`saveMeasuredReceivers()` above the scan turns that test red; so does
dropping `withinType` from Transport Settings' ↑/↓ for its test — both seen
with the round trip in §4. The rest is new code, with no old version to see
red against.

**Known, not measured:**

- The scan's fresh figures reach Auto Wine only through the Empire Overview
  board: Send Resources does not record fetched responses in its town cache.
  Without the board, Start plans on the old cache.
- The board's events are synchronous, but whether its DOM is redrawn before
  Load reads it has not been seen live.
- A scan that falls back to walking ends in `backToCity`, which can reload
  the page; the rest of Start then never runs.
- Shipping is still broken (§0, plan §2.A), and Start now switches the
  Transport timer on by itself.

**What to try on the game:** ↑/↓ in all three places, one row per press;
Start with one source → "Sync finished" toast, wine shipments queued,
Transport's button reads "Stop Timer"; Save in Auto Wine Settings → wine
shipments queued, timer still off.

---

## 13. The later 02/10 round: stock, zero amounts, runner per timer, strings, 1.4

Committed as `4f9436c` together with §12 (docs in `3209964`); not pushed;
not in `dist/`; not tried on the game. The plan's write-up, in
Vietnamese, is §2.L (five parts); the measured facts are in §2 ("Added
02/10"), the decisions in §5 ("Added 02/10, later"). 515 → 537 tests,
typecheck and prettier clean.

| Part | What | Where |
| ---- | ---- | ----- |
| 1 | `readCurrentStock(resource)` (model, then `SEL.globalMenu.resource`, else 0). In `handleSendResource`, `available = stock − reserve`; short of the task and of one ship → `defer`. A `tooLittle(merchantsIdle)` closure runs before navigating and again at the form, before anything is entered | `game-state.ts`, `core/ikariam/selectors.ts`, `features/send-resources.ts` |
| 2 | `readSendForm`: an empty field or one of digits worth 0 is skipped; anything else not all digits is invalid | `ui/dialogs.ts`, `messages.ts` |
| 3 | `TaskRunnerOptions.allowsType`; `allowedTasks()` feeds `nextTask` and the defer-cooldown count. `app.ts`: `allowsTaskType`, `oneOffRunTypes` (Build's Start), `syncRunnerToFlags` also wants the runner for a one-off run, `onDrain` clears it | `core/task-queue.ts`, `app.ts` |
| 4 | `RESOURCE_LABEL`, `DURATION`, `resourceLabel()`; `RESOURCE_OPTIONS` built from the labels; `describeTask` shows labels; `listBuildingsInCurrentTown` parses `Name (N)` and takes a non-number as 0 | `messages.ts`, `types.ts`, `features/wine-warning.ts`, `ui/queue-view.ts`, `features/auto-build.ts` |
| 5 | `gotoTown`: form → board → dropdown; `ika_pendingTownSwitch` in `sessionStorage`, `SWITCH_LANDING_WINDOW_MS` = 30 s, cleared on arrival | `navigation.ts` |

**Every part was seen red.** For each, the fix was broken on purpose — a
string replaced in the source from PowerShell, the file copied to the
scratchpad first and copied back after — and the matching tests failed:
part 1's three stock tests against `HEAD`'s handler and its two freighter
tests with the threshold forced to one merchant ship; part 2's two against
the old parsing; part 3's three, one per removed piece (`allowsType`, the
one-off lap, the cooldown count); part 4's building-name test (the old code
gives `"Museum Đang xây NaN"`); part 5's form-first and loop-guard tests.
Test "ships an order smaller than one ship when the stock covers it" is
green on the old code on purpose: it pins that the new rule does not
over-block.

**How 1.4 was settled, for whoever doubts it.** Two console probes, written
to `sessionStorage` so they survive the reload: the first hooked
`HTMLFormElement.prototype.submit`, the `submit` event, `beforeunload` and
`jQuery(document).ajaxSend`; the second logged `ajaxComplete` with the
response's entry names. Both runs (scripts off and on) showed one ajax
request and an unload ~0.3 s later; the response was the `reload` in §2.

**Known, not measured:**

- Each town switch now costs a page load; an Auto Build lap over many towns
  reloads as many times. The board's name route is assumed to reload too.
- Whether the runner picks the task up again after a switch's reload has not
  been seen live. The log should read `Going to town X`, a reload, then the
  task carrying on in X.
- With only freighters idle, a small town waits for ~50,000 in stock or a
  merchant ship to come home.
- Shipping as a whole is still broken (§0, plan §2.A).

**What to try on the game:** a queued amount above a town's stock, under one
ship → the log names the shortfall, nothing ships; Transport Settings with
0s → no error; Build's Start Timer alone with a shipment queued → it stays
*(29/11, §43: with at least one upgrade saved — with none, the timer
refuses with a toast)*;
the queue shows "Wine"/"Crystal"; an Auto Build lap that switches town
through the form, one reload per town, without looping.

---

## 14. The 03/10 round: the menu entry, the window's open state, build times

Committed as `7ed3a85` (docs in `b45f792`); not pushed; in `dist/` since the
03/10 22:54 build; not tried on the game as built code (part 1's cause was
measured with console one-liners). The plan's
write-up, in Vietnamese, is §2.M (three parts); the measured facts are in §2
("Added 03/10"), the decisions in §5 ("Added 03/10"). 537 → 560 tests,
typecheck (both configs) and prettier clean.

| Part | What | Where |
| ---- | ---- | ----- |
| 1 | Left-menu entry like Empire Overview's, **without `expandable`**: `<li class="slot<li count> ika-send-menu">` appended to `.menu_slots`, icon `MENU_ENTRY_ICON`, click toggles the window; IkaEasy's slide-out CSS (`menuEntryStyles`); the fixed corner button only when there is no `.menu_slots`; `SEL.menuSlots` added back | `send-resources/ui/panel.ts`, `core/ikariam/selectors.ts` |
| 2 | `createWindow({ rememberOpen, openByDefault })`; the panel passes both. Stored as `ikaWindowOpen_<id>` in the account store | `core/ui/window.ts`, `send-resources/ui/panel.ts` |
| 3 | "Build time -%" column in the account table: the figure as text (`BUILD_TIME_BUFF_VALUE_CLASS`) + ✎; ✎ → a text field (`BUILD_TIME_BUFF_CLASS`) + ✓; ✓ → `setBuildTimeBuff`, field removed, redraw (`editBuildTimeBuff`, `saveBuildTimeBuff`, actions `account.editBuildTimeBuff`/`account.saveBuildTimeBuff`); no 10 s redraw while a field is open. `accountBuildTimeBuff` + `ACCOUNT_LIST_KEY` in core; `getUpgradeCost`'s time with the buff, `CHRONOS_FORGE_TIME_FACTOR_PER_LEVEL` and `Math.round` to the second | `send-resources/features/summary-account.ts`, `app.ts`, `messages.ts`, `types.ts`, `state.ts`; `core/storage.ts`; `empire-overview/models/building.ts` |

**How part 1 went.** The old Send Resources entry is in
`git show 85f8246:src/send-resources/ui/panel.ts` (`buildLauncher`);
`d41fe28` removed it. Read against Empire Overview's, it differed four
ways at once: no `slotNN` (then `slot98`, still broken), its own image
class, appended at the END of the `ul` after `slot99`, and inserted later
(in `start()`, not at module evaluation). The game's `cityMenu.update` is
not in the repo, so a read-only probe for it was written (plan §2.M part 1)
— and never needed. Two things found while looking settled the direction:
`tools/output/output5.json` shows the game's own "Transport" entry with no
`slotNN`, and IkaEasy V4 adds several entries to the same menu with
`slot<index> ikaeasy_slot` and no `expandable` (`js/utils.js`,
`addToLeftMenu`; template `tpl/utils-leftSlot.ejs`; CSS in
`css/ikaeasy.css`). Three one-liners (§2) then showed `expandable` is the
cause. The entry was built in the shape of the one that worked.

**Tests, and which were seen red.**

- `panel.test.ts`: the 25/09 REGRESSION test ("adds nothing to the game's
  menu") and "always a fixed button" are replaced by four: the entry has no
  `expandable`, is `slot2` after the fixture's two game entries, which stay
  untouched and first; no fixed button with the menu; a fixed button
  without it; the entry toggles the window. Putting `expandable` back on
  the entry turns the REGRESSION test **red**. Also 1 new and 4 changed
  for part 2 (they assumed the window always starts closed; the toggle
  test now clicks the menu entry).
- `window.test.ts` (4): part 2, new code.
- `building.test.ts` (7, `describe("Building.getUpgradeCost time")`):
  the file now builds the avatar bar BEFORE importing `./building`,
  because `empire.ts` reads the account name at module evaluation, and
  stubs `database._globalData` (government + research). Against `HEAD`'s
  `building.ts` the buff, Forge and combined tests went red; with
  `Math.round` removed, four went red. The plain-table, bad-buff and
  Forge-on-itself tests are green on the old code on purpose: they pin that
  the change does not over-apply.
- `storage.test.ts` (3): new code.
- `app.test.ts` (6, "the account table's build time buff"): text until ✎;
  ✓ saves and shows text again; nothing saved without ✓ (even on a
  `change` event); refused figures keep the field open; empty → 0; the
  10 s redraw leaves an open field alone. `app.test.ts` mocks the action
  dispatcher, so the tests press a button by calling the action it carries
  (`actions[button.dataset.ikaAction](button)`). Listeners from earlier
  tests' `start()` stay on the shared document (§4), so the toast is
  asserted with `toHaveBeenCalledWith`, never a count. New behaviour, no
  old version to see red against — but "✓ then text again" was red on its
  first run for a real reason: `renderSummary` saw the still-open field and
  skipped the redraw. ✓ now removes the field first.

**Two traps from this round:**

- An `<input type="number">` sanitises "abc" to `""` in happy-dom as in a
  browser, so a "refuses letters" test read the stored buff as 0. The
  field is text (§5).
- A redraw guard keyed on "a field is open" also blocks the redraw that is
  meant to close it. Close first, then redraw.

**What to try on the game:** a manual shipment with the new menu entry on
the page → the header updates (the one check that matters most here); the
entry's icon and its slide-out on hover; ✎ → a buff → ✓ in the account
table, then the board's Build-tab time tooltip against the game's own
upgrade time in a town with a Chronos' Forge and one without; upgrading the
Forge itself (no reduction); reload with the Send Resources window open,
then closed.

---

## 15. The later 03/10 round: Bug Report saves a file, `createPopup`, `[name, null]`

**Committed 04/10 as `32fe3ba` (docs `ec3fdc4`)**; in `dist/` (03/10 22:54, grepped — §1); not tried on
the game in its final form (the 14:10 report came from an in-between
build that already saved a file and carried `gameData`). The plan's
write-up, in Vietnamese, is §2.N (four parts); the facts are in §2 ("Added
03/10, later"), the decisions in §5 ("Added 03/10, later"), the open
M-Eretria problem in §6. 560 → 567 tests, typecheck (both configs) and
prettier clean.

| What | Where |
| ---- | ----- |
| `bug.report` always saves `ikariam-bug-report-<account>-<UTC time>.json` through `downloadJson`, then `clearBugs()`; the toast names the file, the count, and whether each capture was there (`BUG_REPORT.saved`) | `send-resources/app.ts` (`BUG_REPORT_FILE_PREFIX`), `ui/data-transfer-ui.ts` (`timestampedFilename(account, prefix)`), `messages.ts` |
| `captureGameData` (`shipmentForm`, `createPopupSource`, each in its own `try`), `exportFullBugReport` → `{ text, shipmentFormCaptured, createPopupCaptured }`; `OWN_CONTROLS` keeps the script's own window, launcher and dialogs out of `visibleControls`; `ikaBugReport()` returns the full text | `send-resources/diagnostics.ts` |
| `IkariamPageApi.createPopup(id, title, content, popupType?, className?)`, documented from the game's source; `openPopup` passes `null, null` | `core/ikariam/globals.ts`, `send-resources/ui/dialogs.ts` |
| `[string, null]` response entries skipped without `reportBug` | `empire-overview/game-api.ts` |

**How it went.** The user asked for the Bug Report button to collect the
data the plan waits on instead of typing console commands. Two pasted
reports then arrived cut at 50,000 characters — the end, where `gameData`
sits, lost — and full of one repeating error (§6), so the button moved to
saving a file, then to clearing the recorded bugs after saving. The first
saved file held exactly one bug (the `[name, null]` false positive) and the
`createPopup` source, which closed §2.D. The shipment form was not in it:
the button was pressed on the city view.

**Tests, and which were seen red.**

- `app.test.ts`, "Bug Report" (6): file name and toast; saves with no bug,
  `createPopupSource` present, form reported missing; form captured with
  exactly the game's three controls (a hidden control and the panel's
  buttons left out); `createPopup` unreadable; `ikaBugReport()`; cleared
  after saving and empty the next time. `downloadJson` is captured by a
  partial mock of `./ui/data-transfer-ui` (hoisted, like `showToast`).
  happy-dom gives ordinary elements a non-null `offsetParent`, so the
  hidden control states `offsetParent: null` itself. Red against `HEAD`'s
  `app.ts` (4), without `clearBugs()` (1), without `OWN_CONTROLS` (1).
- `app.test.ts`, "Start asks which source…": `createPopup`'s fourth and
  fifth arguments are `null, null`; red with `"???", "class"`.
- `startup.test.ts` (1): `popupData` and `ingameCounterData` as `null` make
  no "Malformed" record and the good entry still runs; red with the new
  branch disabled. The older REGRESSION test (`["updateBackgroundData"]` is
  still recorded) stays green.

**One trap from this round:** a message that embeds a changing number
(`sent ${secondsAgo}s ago`) defeats the bug reporter's deduplication, which
keys on the message. One fault became dozens of records, pushed everything
else out of the 50-record buffer, and made the report too long to paste.
Put variable figures in the context object, not in the message — the
"did not land" message still does this (offered, not taken yet).

**What to try on the game:** press Bug Report on the Trading Port's
shipment form ("Transport goods", not sent) and put the file in
`tools/output/` — that is §2.A's missing capture; open a settings dialog
(it should look as before); switch town and check the next report has no
"Malformed ajaxResponse entry".

---

## 16. The 03–04/10 rounds: the runner's console, the trading port, seven small items

**Committed 04/10 as `32fe3ba` (docs `ec3fdc4`)**; in `dist/` since the 04/10 09:09 build; tried on the game
by the user the same day — "roughly ok" (§17). The plan's
write-ups, in Vietnamese, are §2.O (four parts) and §2.P (seven items); the
facts are in §2 ("Added 03–04/10"), the decisions in §5 ("Added 03–04/10"),
the still-open M-Eretria switch in §6. 567 → 578 tests, typecheck (both
configs) clean, prettier clean on every file touched.

| What | Where |
| ---- | ----- |
| `writeToConsole`; the runner, `logInfo`, and the `console.warn`s of `bug-report`, `storage`, `ship-capacity`, `ui/actions` use it | `core/logger.ts`, `core/task-queue.ts`, the four files |
| "did not land" without the seconds; the seconds logged before the throw | `send-resources/navigation.ts` |
| `log` in the saved report: `recentLogLines(200)` | `core/logger.ts`, `send-resources/diagnostics.ts` |
| `openShipmentForm`, `townHasPort`; `handleSendResource` uses them and waits for the form to close after the submit; `SEL.shipmentForm`, `SEL.shipmentDestination`; `dockCities`, `cityPositionLink`, `openPort`, `clickDestinationTown`, `adjustDestinationIndex` deleted | `send-resources/navigation.ts`, `features/send-resources.ts`, `core/ikariam/selectors.ts` |
| Labels and `DURATION.hoursToTenths` in the dialogs; Close button removed | `send-resources/ui/dialogs.ts`, `messages.ts` |
| `needingShip` with `Math.ceil` | `send-resources/features/barbarian.ts` |
| Month = 2,592,000 s | `core/format.ts`, `empire-overview/utils.ts` |
| `TaskRunner.currentTaskId`; `setCurrentTaskSource`, `currentTask` in the queue view; `describeCurrentTransfer(task)` | `core/task-queue.ts`, `send-resources/ui/queue-view.ts`, `app.ts`, `features/send-resources.ts` |
| `wineWarnedCityIds` | `empire-overview/render.ts` |
| Space removed from `registerHotkeys`; the launcher calls `togglePanel` | `send-resources/app.ts`, `ui/panel.ts` |

**How it went.** Two Bug Report files (03/10 23:04 and 23:06) arrived. The
second held `console.error is not a function` at `TaskRunner.tick` — the
reason a failing task never reached the five-throw limit; the first held
the shipment form, which unblocked §2.A. The user chose all four follow-ups
(safe console, no seconds in the message, log in the report, the port),
then the list of small items, with two questions settled first: "Warning
wine" once per town until it clears, and Space for Empire Overview only.

**Tests, and which were seen red** (each fix broken on purpose, the matching
test run, the file restored — §4's round trip):

- `task-queue.test.ts`: the runner still drops a task with
  `console.error` undefined — red with `console.error(e)` back. Four tests
  for `currentTaskId` (stopped, running, past a `retry`, past a type
  `allowsType` refuses).
- `navigation.test.ts`: the same message at 2 s and 17 s — red with the
  seconds back. `townHasPort` (3) and `openShipmentForm` (4) replace 9 old
  tests of the deleted functions.
- `send-resources.test.ts`: the fake game now opens the form through
  `ajaxHandlerCall`, with the hidden `destinationCityId`; one new test (no
  port → `defer`). Against `HEAD`'s `send-resources.ts`, `navigation.ts`
  and `selectors.ts`, 8 of 13 red — every test that reaches the form.
- `app.test.ts`: the report's `log` (200 newest of 250 — new, no old
  version); "Crystal" in the Transport Settings table — red with the raw id;
  Space leaves the window alone — red with a Space case added back.
- `format.test.ts`: 30 days is "1M", 29 days 5 hours is "29D 5h" — red with
  2,520,000. Compared after `trim()`: the formatter pads trailing zero units,
  as the original did.
- `queue-view.test.ts`: ▶ follows the source, none for `null` — red with
  `queue.head()` back.
- `startup.test.ts`: one toast across refreshes, a second after the town
  went above the threshold and back — red with the guard disabled. The
  `renderWine` helper now clears toasts before the response and counts all
  of them: the old helper cleared them between two draws, so it depended on
  the toast repeating.
- No test for the Close button or `needingShip` (`barbarian.ts` has no test
  file; creating one was not asked for).

**Two traps from this round:**

- **A console call can be the bug.** On the game's page `console.error` is
  undefined, and a call to it inside a `catch` silently disabled everything
  after it. Never call `console.*` directly from code that runs in the
  page; use `writeToConsole`.
- **Read the installed build, not the `dist/` build.** A report from the
  browser reflected an older install than the latest `dist/`; two "still
  broken" findings were already fixed in `dist/`.

**What to try on the game** (after building and reinstalling both
userscripts): a small shipment through Transport Settings and Transport's
Start Timer — it should reach the right town and log `Sent N …`; Auto Build
with a failing switch should give up after five throws instead of every
second for ever; a Bug Report file should carry `log`; the Barbarian
Village ship count; "1M" in long upgrade times; the ▶ while a shipment
waits for ships; "Warning wine" once; Space toggling the Empire board only.

---

## 17. 04/10: the user's test on the game, ten-row lists, Close is back

The plan's write-ups, in Vietnamese, are §2.Q (the test) and §2.R (the
changes); the decisions are in §5 ("Added 04/10").

**The test.** The user was sent the "try on the game" list, grouped: the
port (§16), the runner dropping a failing task, the menu entry and the
build times (§14), §16's small items, every older list — the 26–28/09
round's bugs 3–6, the 28–29/09 rounds, the 29/09 evening round, both 02/10
rounds — and the building figures (U/V). Built at 04/10 09:09, which holds
everything up to §16. The verdict, for that list and for the M-Eretria
switch: **"cả 2 tạm ok" — both roughly ok.** No Bug Report file, no log
and no per-item results came with it, so nothing here counts as measured:
the specific risks written down item by item (the board's scrolling tabs,
`townHasPort` and a shipyard under construction, …) keep their open
status. The M-Eretria switch did not come back; its cause was never found.

**The changes** — committed 04/10 as `32fe3ba` (docs `ec3fdc4`); in
`dist/` (04/10 09:44, grepped); not tried on the game. 578 → 583 tests, typecheck (both configs) and prettier
clean.

| What | Where |
| ---- | ----- |
| `capVisibleRows(box, rowSelector, count)`: `max-height` to the bottom of row `count`, `overflow-y: auto`; no cap at or under `count` rows; a box with no layout keeps its cap; `scrollTop` kept | `core/dom.ts` |
| Queue: the table inside `div.ika-queue-scroll`, capped after every redraw (`tr[data-ika-queue-id]`, `VISIBLE_ROWS` = 10, exported) | `send-resources/ui/queue-view.ts` |
| Transport Settings: the table inside `div#resourceTableScroll`, capped in `renderResourceTable` (`#resourceTableBody > tr`) | `send-resources/ui/dialogs.ts` |
| Auto Build Settings: Close (`dialog.close`) back after Save | `send-resources/ui/dialogs.ts` |

**Tests, and which were seen red.** happy-dom has no layout, so the tests
give every row 20 px by stubbing `getBoundingClientRect` (and restore it).
`queue-view.test.ts` (3): twelve tasks → `220px` (header plus ten),
`overflow-y: auto`; ten → no cap; no layout → no meaningless height.
`app.test.ts` (2): Transport Settings with twelve shipments → `220px` (the
test imports `renderResourceTable` from the app's own module copy after
`startWith`); the Auto Build dialog's HTML has both `build.save` and
`dialog.close`. Red with the queue's cap call removed, with the table's
removed, and with the Close button removed — one test each.

**What to try on the game:** a queue of more than ten tasks — ten rows, then
a scroll bar; open the panel after the queue grew — capped within a few
seconds; Transport Settings with more than ten shipments — scrolls; Auto
Build Settings — Save and Close.

---

## 18. 04/10 midday: whole ships, wine drunk on the way, four small items

**Committed as `b2e9084`**, and the user's `barbarian.ts` change as
`3f8a51b`; in `dist/` (04/10 13:11); not tried on the game. The plan's
write-up, in Vietnamese, is §2.S; the decisions are in §5 ("Added 04/10,
midday").

| What | Where |
| ---- | ----- |
| S: `distributeWine(towns, supply, { shipCapacity })` rounds a share of one ship or more down to whole ships; `planWineRun` passes `getPerShipCapacity()` | `send-resources/features/wine-distribution.ts`, `features/auto-wine.ts` |
| T: `recordRouteTime` reads `#loadingTime` + `#journeyTime` before the submit; `parseDurationSeconds`; `KEY.routeTimes = "ikaRouteTimes"` per account (`recordRouteSeconds`, `routeSeconds`), exported as `measurements` | `features/send-resources.ts`, `core/format.ts`, `state.ts`, `core/data-transfer.ts` |
| T: `WineTown.transitHours`, `stockOnArrival`; `buildWineTowns(receivers, board, fromTown)` | `features/wine-distribution.ts`, `features/auto-wine.ts` |
| Status line names an upgrade (`describeCurrentTransfer`) | `features/send-resources.ts` |
| Only sea slot a building site and no form → `defer` (`townHasBuiltPort`, `seaSlotHas`) | `navigation.ts`, `features/send-resources.ts` |
| Header rows of the queue and Transport Settings' table `position: sticky` | `ui/styles.ts` |
| `togglePanel` redraws the queue when it opens | `ui/panel.ts` |
| Barbarian Village annotated with ships + 1 (`annotate(…, true)`) — the user's change | `features/barbarian.ts` |

**Tests:** the existing Auto Wine test now expects 31,500 — S's rounding.
The documents were not updated in this commit; §19's round did it.

**What to try on the game:** a receiving town that needs more than one
ship — whole ships go; after a few manual shipments between two towns,
Auto Wine gives the distant one more; a town upgrading its port — its
shipment waits instead of failing.

---

## 19. 04/10 afternoon: the user's answers, six plan items, levels past 50

**Committed as `c78b49e` (docs `0da427b`), not pushed**; in `dist/` (04/10
13:11, grepped); **not tried on the game.** The plan's write-ups, in Vietnamese, are §2.T (seven parts) and §2.U
(four); the decisions are in §5 ("Added 04/10, afternoon"); the facts in §2
("Added 04/10"); the loose ends in §7. 583 → 643 tests across §18 and §19
(605 once 2.6 and R were in), 35 files; typecheck and prettier clean on every file touched.

**How it went.** The user answered plan question 2 ("ok, do as proposed")
and question 3 ("do as proposed"), then said "continue" between items. Each
item was proposed with its options before it was built: K needed nothing;
O was explained and dropped; J and E each got a question with options, and
the user took the recommendation; for E the user added, mid-build, that it
must be tested thoroughly and checked against a Bug Report from the game;
2.8 turned out to be mostly present already, and the user took the small
option. Then the user supplied `docs/wiki/s303/` for item U, with the rule
"Constant stores the original time; s303's is after a −50% buff, so ×2";
the 14% on costs was found here and settled by a question.

| Item | What | Where |
| ---- | ---- | ----- |
| 2.6 | `announceSync`, `onSyncChange` (`ika:syncStarted` / `ika:syncFinished` on `document`); `syncAllTowns` wraps the refresh in them; `syncIndicatorHtml`, `SYNCING_CLASS`, the spin keyframes | `core/ikariam/http.ts`, `send-resources/features/sync-towns.ts`, `empire-overview/render.ts`, `main.ts`, `helpers.ts` |
| R | `CheckForUpdates`, `scriptId`, `scriptName`, the Update button, the `autoUpdates` checkbox and the "Global" group removed, with a "REMOVED (not in the original)" comment; the schema key kept | `empire-overview/empire.ts`, `render.ts`, `constants.ts` |
| K | `readBuildingSlot` (shared with the settings dialog), `showBuildingLevels`, `startBuildingLevelObserver`, `BUILDING_LEVEL_CLASS`; started in `app.start()` | `send-resources/features/auto-build.ts`, `ui/styles.ts`, `app.ts` |
| J | `notify`, `setNotificationEnabled`, `forgetNotification`, `ikaNotifications` / `ikaNotified`; `TaskRunner`'s `onTaskDropped`; `notifyLowWine`; the hooks in `completeUpgrade` and `updateTransportComplete`; the checkboxes in the board's Settings and the panel's "Notifications" group | `core/notifications.ts` (new), `core/task-queue.ts`, `core/messages.ts`, `core/data-transfer.ts`, `send-resources/features/wine-warning.ts`, `app.ts`, `ui/panel.ts`, `empire-overview/models/building.ts`, `models/movement.ts`, `render.ts` |
| E | `upgradeBuildingNow`, `findUpgradeLink`, `responseFeedback`, `quickUpgradeTraces` (`ikaQuickUpgradeTrace`); the ▲ button (`QUICK_UPGRADE_CLASS`), `cityBuildingOfCell`, `quickUpgrade`; `gameData.quickUpgrades` and its toast line in Bug Report | `core/ikariam/http.ts`, `empire-overview/render.ts`, `helpers.ts`, `send-resources/diagnostics.ts`, `messages.ts` |
| 2.8 | `getStockTip` in `dynamicTip`; `data-tooltip="dynamic"` on `span.current`; `stockTip_*` strings | `empire-overview/render.ts`, `constants.ts` |
| U | 704 levels appended to 28 buildings' tables (costs ÷ 0.86, time × 2, effects as shown); a comment on `BuildingData` naming both sources and the conversion | `empire-overview/constants.ts` |

**Tests, and which were seen red** (each fix broken on purpose, the matching
test run, the file restored):

- 2.6 — `http.test.ts` (the announcement crosses two module copies),
  `sync-towns.test.ts`, `startup.test.ts` (three marks; the class on and
  off). R — `startup.test.ts`: no Update button, no `autoUpdates` checkbox.
- K — `auto-build.test.ts` (3). Red: writing the label unconditionally
  makes the observer loop for ever — the test hangs rather than fails.
- J — `notifications.test.ts` (10), `task-queue.test.ts` (2),
  `wine-warning.test.ts` (2), `panel.test.ts` (3), `building.test.ts` (2).
  Red: the stale-event check, the de-duplication, the give-up callback, the
  untick on refusal, the wine reset — one each.
- E — `http.test.ts` (9), `startup.test.ts` (2), `app.test.ts` (2). Red: the
  upgradable condition, the button lock, the trace, a `#` link. **Two
  checks did not go red and both exposed dead code, now removed**: a
  `disabled` guard in the handler (a disabled button fires no click) and
  deleting `actionRequest`/`ajax` from the link (`ikariamRequest`
  overwrites them).
- 2.8 — `startup.test.ts` (1). Red: the hook, the gold exclusion, the
  attribute.
- U — `constants.test.ts` (2): Academy level 51 from s303, converted; level
  50 from s800, untouched. Beyond the tests, a one-off script checked all
  125 existing tables unchanged and all 704 new levels against the pages.

**Traps from this round:**

- **`app.test.ts` counts the app's timers exactly** (`vi.getTimerCount()`
  against `IDLE`/`RUNNING`). K's first observer coalesced with a
  `setTimeout(0)` and turned 12 of those tests red. A `MutationObserver`
  already batches its records per microtask; no timer was needed.
- **The panel's click dispatcher calls `preventDefault`**, and a cancelled
  click on a checkbox puts the tick back. J's panel checkboxes listen to
  `change` on the window content instead.
- **`auto-build.test.ts` installs fake timers file-wide**; a test that waits
  on a real observer has to switch back (`vi.useRealTimers()` in its own
  `beforeEach`), as the fast-path tests already did.
- **Shell quoting ate code twice**: backticks inside a `node -e "…"` in
  bash were taken as command substitution (an empty template literal
  landed in `wine-warning.ts` and in a test), and a CSS rule inserted into
  `helpers.ts`'s single-quoted style string went in with real line breaks,
  breaking the whole file. Write longer patches with the Write tool to a
  scratch file and splice them in with a short script; check
  `git diff --stat` after any edit to `helpers.ts`'s one-line style string.
- **A help page's costs are not base figures** on an account with Pulley,
  Geometry or Spirit Level (§2, "Added 04/10"). Check any new crawl against
  overlapping levels before loading it.

**What to try on the game** (after reinstalling both userscripts from the
13:11 `dist/`):

- 2.6: refresh every town from Send Resources — the ↻ marks spin, then stop.
- R: the board's Settings has no Update button.
- K: labels on the city view; start an upgrade — `12` becomes `12→13`
  without a reload.
- J: tick each kind (the browser asks once); wait for a building to finish
  and for a task to be dropped; a board checkbox reporting "cannot show
  notifications" means the sandbox has no `Notification` (§7).
- **E, as the user asked: one upgrade that starts, one the game refuses**
  (for example a town that has just started another building, before the
  board recolours its cell), **then Bug Report**, and the file into
  `tools/output/`. Read `gameData.quickUpgrades` against §2's "Read from
  code, NOT measured" before trusting the toasts.
- 2.8: hover a stock figure in the Resource tab.
- U: a building past level 50 shows costs and a time on the board; for one
  of them, compare with the game's own upgrade view on s303 (the game's
  figure will be lower by the server buff and the research — the board
  applies both).

---

## 20. 04/10 evening: ▲ left the cell idle

**Committed as `cefcc92` (docs in the commit after `9c363f7`), not pushed;
in `dist/` (04/10 21:21, grepped); not tried on the game.** The plan's
write-up, in Vietnamese, is §2.V; the decisions are in §5 ("Added 04/10, evening");
the inferred fact in §2 (end of "Read from code, NOT measured"); the loose
ends in §7. 643 → 645 tests, 35 files; typecheck (both configs) and
prettier clean on both files touched.

**Reported by the user:** on the Empire Overview board, ▲ starts the
upgrade ("Upgrade started: …"), but the building's cell does not turn to
upgrading; a scan, or switching to that town, puts it right.

**How it was traced** (from code; no capture):

- The board changes a building's state only from a response's
  `updateGlobalData.backgroundData.position` or `updateBackgroundData`
  (`game-api.ts`, `setupEventHandlers` → `updateBuildingData` →
  `City.updateBuildingsDataFromAjax` → `Building.update`, which reads
  `completed`). Only while the page's background is the city view
  (`ikariam.viewIsCity`) — a scan worked for the user, so that held.
- `upgradeBuildingNow` sends two requests. The first (the building's view)
  sends `backgroundView=city` and `currentCityId`, but describes the town
  before the upgrade. The second (the order) sends the button link's own
  parameters only; the test fixture's link has neither. So its response
  most likely carries no buildings.
- IkaEasy V4 sends that same link through the page's `ajaxHandlerCall`
  (`js/page/bg/city.js`), which adds the view context; its demolish link
  writes `backgroundView=city&currentCityId=…` out.
- The `render.updateChangesForCityBuilding(city.getId, [])` after success
  was copied from the board's handler for the game's own button and does
  nothing with an empty array (§7).

| What | Where |
| ---- | ----- |
| On `outcome.started`: toast, then `return fetchTown(city.getId)` with its rejection handled (`reportBug`, `where: "quick upgrade refresh"`), so `finally` unlocks ▲ only after the refresh and a failed refresh never reaches the "failed" toast | `empire-overview/render.ts`, `quickUpgrade` |
| `updateChangesForCityBuilding(city.getId, [])` removed | same |
| `fetchTown` imported next to `upgradeBuildingNow` | same |

**Tests** — `startup.test.ts`, "the quick upgrade button" (+2), both
mocking `@core/ikariam/http` with `vi.doMock` as the existing test does:

- REGRESSION: `started` → `fetchTown(297034)`, the toast, ▲ still disabled
  while the refresh is pending, enabled once it resolves.
- A refresh that rejects → no "Upgrade request failed", ▲ enabled again.
- Seen red with §4's PowerShell round trip: `HEAD`'s `render.ts` → both red;
  with only the refresh's rejection handler taken out → the second red.
  The file was copied back and `git diff --stat` checked after each.

**What to try on the game** (after reinstalling Empire Overview from the
21:21 `dist/`): ▲ on an upgradable cell → "Upgrade started" → within seconds the
cell shows the building upgrading, no scan; ▲ cannot be clicked meanwhile.
Then Bug Report into `tools/output/` — `gameData.quickUpgrades[].upgradeLink`
and `upgradeResponse` settle §2's inferred cause.

---

## 21. 04/10 evening, later: Chrome would not load the extension

**Committed as `9c363f7` (docs in the commit after it), not pushed;
`dist/extension/` rebuilt 04/10 21:21; not yet loaded again in Chrome.**
The plan's write-up, in Vietnamese, is §2.W; the facts are in §2 ("Added
04/10, evening, later"), the decision in §5, the trap in §4, the loose end
in §7.

**Reported by the user:** Load unpacked of `D:\Working\Ika\dist\extension`:

```
Failed to load extension
Invalid value for 'content_scripts[0].exclude_matches[0]': Invalid host wildcard.
Could not load manifest.
```

**Cause.** `writeManifest` in `build/build-extension.mjs` wrote
`exclude_matches: ["*://board.*.ikariam.gameforge.com/*",
"*://*.ikariam.gameforge.com/board*"]` to keep the scripts off the forum.
The first has a `*` in the middle of the host, which Chrome's match
patterns forbid (§2). `git log -L` on those lines: they arrived with
`e551bb8`, the toolchain commit, and were never changed — the extension has
never loaded. The userscripts were unaffected: their `@exclude`
(`excludeBoard` in `build/shared.ts`) is a glob.

| What | Where |
| ---- | ----- |
| `*://board.*.ikariam.gameforge.com/*` moved to `exclude_globs`, with a comment saying why | `build/build-extension.mjs`, `writeManifest` |
| `*://*.ikariam.gameforge.com/board*` kept in `exclude_matches` | same |

**Checked:** `npm run build:extension`, then read
`dist/extension/manifest.json`: the two exclusions as above; every other
pattern (`matches`, `host_permissions`, `web_accessible_resources`) starts
its host with `*.`. **No test** — nothing in the repo tests `build/` — and
Chrome has not loaded it yet.

**What to try:** switch the two userscripts off in Tampermonkey; in
`chrome://extensions`, Load unpacked `dist/extension` (or Reload its card)
→ no error; open the game → the Empire Overview board and the Send
Resources panel appear and work as the userscripts do. A new error from
Chrome → paste it; a page that misbehaves → Bug Report, as usual.

---

## 22. 05/10: a review of all of `src`, and its fixes

**Committed later as `1baf274` (docs `772a055`); in `dist/` (05/10 02:03, grepped); not tried on the game.**
The plan's write-up, in Vietnamese, is §2.X (a table of every fix); the
facts are in §2 ("Added 05/10"), the decisions in §5, the traps in §4, the
leftovers in §7. The review itself, finding by finding, is
`sample/review-source/review-src-2026-10-04.md`. 645 → 698 tests, 35 → 38
files; typecheck clean on both configs; prettier clean on every file
touched (the three test files off at `HEAD` stay off).

**How it went.** The user asked for a review of `src` following
`sample/prompt/review-source-workflow.md`, chose "all of `src`" over "what
changed since `1983f45`", and chose agents by dimension. Six read-only
agents ran in parallel: correctness of `core` + `extension`, of
`send-resources` and of `empire-overview`; code quality (the prompt's step
2b) for two areas; tests, documents and security. Their reports were
merged, duplicates dropped (three agents found the `innerHTML` town names),
and every 🔴/⚠️ checked at `file:line` before it went into the report —
which is how the token finding was confirmed against the real reports in
`tools/output/` (none held a token yet; the next one after ▲ would have).
The user then had the report written to a new file and said "fix in the
proposed order", and answered three questions on the way (§5).

| Item | What | Where |
| ---- | ---- | ----- |
| 🔴 1 | `isolatedSubscriber` in `events()` (a `reportBug` per throw, `unsub` through a wrapper map); `FETCHED_RESPONSE` published with fetched responses; `parseViewData(view, html, tData, fetched)` — a fetched response runs `parseTownHall(tData, quiet)` only; `parseViewData` in its own try; `parsePalace` returns on an empty form of government; `upgradeSuccessCheck` guards `[name, null]` | `empire-overview/events.ts`, `game-api.ts`, `main.ts`, `render.ts` |
| 🔴 2 | out of action points and no cargo field → `defer`; `TaskResult`'s comment states the rule | `send-resources/features/send-resources.ts`, `core/task-queue.ts` |
| ⚠️ 4 | `cityBeforeResponse` restored after a fetched response, no `cityChanged` | `game-api.ts` |
| ⚠️ 5 | `redactTokens`, `TOKEN_PLACEHOLDER`; every token of the run (`noteToken`, the link's) taken out of the trace before it is cut | `core/ikariam/http.ts` |
| ⚠️ 11 | `readTownName(element)`, used by `getCurrentTownName`, `clickBoardTownName`, `getTownNameFromList`'s fallback, `openAutoBuildDialog`, `enqueueAutoBuild` | `core/ikariam/globals.ts` and the callers |
| 🔴 3 | 39 plan references out; `var test` removed; `city.ts` one-letter names renamed (by a script limited to the two getters, diff read) | ~25 files |
| ⚠️ 6 | `importData` re-classifies (`classifyKey`), string values only, `IMPORT_NOTES.notOurs`; `escapeHtml` on the buff cell, five board templates, the resource label | `core/data-transfer.ts`, `core/messages.ts`, `summary-account.ts`, `render.ts`, `ui/dialogs.ts`, `messages.ts` |
| ⚠️ 7 | `saveOneOffRunTypes`, `addOneOffRunType`, `clearOneOffRunTypes`, `restoreOneOffRunTypes` | `send-resources/app.ts` |
| ⚠️ 8 | submit looked for before entering and at the click; missing → `defer` | `features/send-resources.ts` |
| ⚠️ 9 | `wineStatus` treats ticked senders as not running out | `features/wine-warning.ts` |
| ⚠️ 10 | first snapshot kept apart | `core/bug-report.ts` |
| ⚠️ 12, 15 | `languageText()` in `utils.ts`; `const`/`let` in new board code; `errorMessage`, `ensureStyle`, `isTypingTarget`, `reductionBuildingPercent`, `accountsInBundle` | as listed in plan §2.X |
| ⚠️ 13 | three GM shims, their declarations, grants and test stubs; the zoom toggle; `waitForElements`; a re-export; two unused strings; `_version`/`isOldVersion`; empty `//todo`s; `TaskHandler<any>`; the board's Website and Report Bug buttons and their four strings | as listed in plan §2.X |
| ⚠️ 14 | `describeCurrentTransfer` → `describeTask` | `features/send-resources.ts` |
| ⚠️ 16 | `ikaAjaxTrace` classified; documents corrected | `core/data-transfer.ts`, docs, `project-summary.md` |
| ⚠️ 17 | `core/dom.test.ts`, `features/summary-account.test.ts`, `ui/data-transfer-ui.test.ts` | new |
| found while testing | the keep-alive skipped its first reload at minute :00 (`Number(null)` is 0) | `features/summary-account.ts` |

**Tests, and which were seen red.** Each fix was broken on purpose and the
matching test run, then the file restored (§4's round trip, plus a Node
`break.mjs` for single-string breaks):

- 🔴 1, four combinations: all four files at `HEAD` → 4 red; `events.ts`
  alone → the subscriber test; `game-api.ts` + `main.ts` → the Palace and
  Town Hall tests; `render.ts` alone → the `provideFeedback` test.
- ⚠️ 4: only the `_currentCity` restore line removed → red (a check with
  `game-api.ts` at `HEAD` was red too, but mixed with `main.ts` importing a
  name `HEAD` lacks, so the narrower one is the one that counts).
- ⚠️ 5: `redactTokens` returning its input → 2 red. 🔴 2, ⚠️ 6 (three
  tests), ⚠️ 7, ⚠️ 8, ⚠️ 9, ⚠️ 10, ⚠️ 11 (two), ⚠️ 14, ⚠️ 16, the buttons:
  each red against `HEAD` or with its lines taken out.
- New files: `escapeHtml` without the quote → 2 red; the remap left out →
  1 red; the keep-alive's minute check or its reload guard taken out → 1
  red each; `summary-account.ts` at `HEAD` → the two minute :00 tests red.
- Refactors (⚠️ 12, 15) change no behaviour: the suite stayed green.

**What to try on the game** (after reinstalling both userscripts from the
05/10 02:03 `dist/`):

- ▲ on a Palace or Museum cell if one is upgradable, then use the board: it
  must keep updating (before, it froze until a reload).
- A scan: no row of "Updated:" toasts with no name; the highlighted row
  stays the town on screen; a town name or transport button on the board
  works for the last town scanned.
- A queued shipment from a town with 0 action points and an upgrade in
  another town, both timers on: no reloading back and forth.
- Build's Start (one lap, timer off) across several towns: every town gets
  its turn.
- The board's Settings: no Website or Report Bug button.
- ▲, then Bug Report: the file holds no `actionRequest=` value.
- The status line names a shipment as the queue does (`12,000 Crystal: A →
  B`).

---

## 23. 17/10: Auto Wine's shipping order, and Auto Build Settings' width

**Committed later as `21464dd` (docs `534f066`), pushed; not in `dist/`; not tried on the game.** The plan's write-up,
in Vietnamese, is §2.Y. 698 → 699 tests, 38 files; typecheck (both configs)
and prettier clean.

| What | Where |
| ---- | ----- |
| `enqueueWineRun` queues the allocations with `add > 0` sorted by `stock / consume` ascending (hours of wine left now); the sort is stable, so ties keep the configured order | `send-resources/features/auto-wine.ts` |
| `#autoBuildTable { max-width: 1250px }`; `#autoBuildTable > tbody { display: table; width: max-content }`; the first cell of every row `position: sticky; left: 0` with a background | `send-resources/ui/styles.ts` |

**Decisions, chosen by the user:**

- "Fewest wine" means **hours left** (stock ÷ consumption), not the absolute
  stock and not the stock on arrival. Offered: all three; the user took hours
  left. A town that drinks fast but holds more wine still goes first if it is
  about to run dry.
- The width cap is **1250px** (first asked as 1.5 times the 500px height cap,
  750px, then raised). Past it the table scrolls sideways; the column widths
  stay as they were, and only the first column is pinned.

**Test:** `auto-wine.test.ts`, in `enqueueWineRun` (+1): Sparta 1,000 wine at
100/h (10 h) and Corinth 2,000 at 1,000/h (2 h) → Corinth is queued first
although it holds more wine, so the test tells hours left from stock. Red
against `HEAD`'s `auto-wine.ts` (it gave `["1", "2"]`), restored after. The
CSS has no test: happy-dom has no layout.

**A trap from this round:** `#autoBuildTable` is a `display: block` element
(`.fullTable`) holding table rows. `max-width` on it alone made the rows fit
the box, so every town column shrank — the user saw "the columns get narrower
with every town". Making its `tbody` a `display: table` at `max-content`
width lets the rows keep their natural width inside the scroll box.

**Known, not done:**

- The order uses the stock now. `transitHours` is not counted, though
  `distributeWine` does count it for the split.
- The settings dialog's preview table still lists towns in the configured
  order.
- The header row of the build dialog is not pinned when scrolling down; only
  the first column is.
- The sticky column's colours (`#fdf7dd`, `#f8e7b3`) were picked from the
  panel's own palette, not measured against the game's popup.

**What to try on the game** (after building and reinstalling): Auto Wine with
two or more receiving towns at different hours → the queue lists the town with
the fewest hours first and ships in that order; Auto Build Settings with many
towns queued → the dialog stops at 1250px, scrolls sideways, the columns keep
their width, "List Building" stays put. Without a build, the CSS can be tried
from the console with a `<style>` on `#ikaMationTransporterDialog #autoBuildTable`.

---

## 24. 22/10: three fixes from the review's 💡 list

**Committed later as `e7f2acb` (docs `455047d`); in the 22/10 `dist/`
(built on Linux, grepped); not tried on the game.** The plan's write-up, in
Vietnamese, is §2.Z. The user asked
for "the things that can be done" from the remaining plan; these three were
the 💡 items whose fix has one obvious shape. The others need a measurement
or a choice (§7). 699 → 701 tests, 38 files; typecheck (both configs) and
prettier clean on every file touched.

| What | Where |
| ---- | ----- |
| The status poll publishes `BUILDINGS_UPDATED` as `(cityId, [changes])`, as `completeUpgrade` and `City` do. It sent `([changes])`, so `render.updateChangesForCityBuilding(cityID, changes)` looked a city up by an array, found none, and a cell never turned upgradable (or back) by itself | `empire-overview/models/building.ts`, `startUpgradeTimer` |
| `TaskRunner.start()` clears `pausedUntil`. A Stop then a Start inside the 60 s rest after a full lap of `defer` ran nothing until the rest was over | `core/task-queue.ts` |
| The logger reads and writes the log box with `textContent`, not `innerHTML`. Reading `innerHTML` back escaped `&`, `<`, `>`, and that escaped text was stored and reached Bug Report | `core/logger.ts` |

**Tests, and each seen red** (a Node script took the fix out, ran the one
test file, and put the file back from a copy; `md5sum -c` confirmed all
three restored):

- `building.test.ts`, "polls the building itself": the city stub has an id,
  and the subscriber now takes `(cityId, changes)` and expects the id. Red
  with `pub([changes])` back. The old version of this test asserted the
  buggy shape (`seen[0][0]` was the changes).
- `task-queue.test.ts` (+1): two shipments defer, a lap rests 60 s, Stop,
  Start, one tick → a handler call. Red without the reset.
- `app.test.ts`, "Bug Report" (+1): a line with `"A & B" <1>` reaches the
  report unescaped. Red with `innerHTML` back. This file mocks `logInfo`, so
  the test calls the real one through `vi.importActual`; Bug Report reads
  the stored copy, not the module. There is no `core/logger.test.ts`, and a
  new file was not asked for.

**Known, not done:**

- Log lines stored before this build are still escaped (`&amp;`) and now
  show as such in the box and in Bug Report, until the 100,000-character
  cap pushes them out. Not converted.
- With the status poll fixed, every building's 3 s poll now actually
  redraws its cell on a change, and `database.SaveSoon` (also subscribed)
  runs on each — the same path `completeUpgrade` already takes. Load not
  measured on a full empire.

**What to try on the game:** a town short of resources for an upgrade —
once production makes it affordable, its Build-tab cell turns upgradable
within a few seconds, with no scan; Stop Timer then Start Timer while the
panel log says "pausing for 60s" — the queue runs at once; a town name with
`&` in the log, then Bug Report — the file shows `&`, not `&amp;`.

---

## 25. 22/10, later: Crawl Building becomes Crawl, with a wine crawl

**Committed later as `e7f2acb` (docs `455047d`); in the 22/10 `dist/`
(grepped); not tried on the game.** The plan's write-up, in Vietnamese, is
§2.AA. 701 → 710 tests, 38 files;
typecheck (both configs) and prettier clean on every file touched.

**Asked for by the user:** the panel button becomes **Crawl**; it opens a
dialog with a checkbox per crawl, the old building crawl being one of them;
a new **Wine** crawl saves

```
const csv = `
account,town,stock,consume,maxSupply
Smalldevil1, S-Nuithanh    , 0    , 194    , 65000
`;
```

where `maxSupply` is the wine the source town can ship.

**Chosen by the user** (four questions, each offered with options):

- The rows are **Auto Wine's receiving towns**, without the source — the
  list `planWineRun` splits wine between.
- `maxSupply` is **the source's stock less one hour of its own
  consumption** — `getSourceSupply`, the `supply` Auto Wine plans with — on
  every row. Several ticked sources → the source popup, as Start does.
- **Scan first, then read** (as Auto Wine's Start); a scan that refuses to
  run (a timer on) saves nothing.
- **Saved as a file**, `ikariam-wine-<account>-<UTC time>.js`, holding
  exactly the snippet. The spacing copies the sample: four spaces before
  each comma, one after.

**Chosen here:** stock and consumption are rounded to whole units
(`Math.round`); a town with no measured figures takes its Wine/h and a stock
of 0, as `buildWineTowns` does for Auto Wine; a backtick, backslash or `${`
in a town name is escaped so the file stays valid JavaScript (a comma in a
name is not — it would add a CSV column); with both boxes ticked the
building is saved first, since the wine part waits for a scan; the boxes
start unticked and are not remembered; the dialog closes when Crawl runs.

| What | Where |
| ---- | ----- |
| `buildWineCsv(fromTown, accountName)`; `hasReceiversFor` (the receivers check and its toasts, moved out of `enqueueWineRun` to share them); `escapeTemplateLiteral` | `send-resources/features/auto-wine.ts` |
| `crawlWine` (receivers → scan → file), `runCrawl`; actions `crawl.open`, `crawl.run`, `crawl.wineFrom`; `buildingHelp.save` removed | `send-resources/app.ts` |
| `openCrawlDialog`, `readCrawlChoice` (checkboxes `#ikaCrawlBuilding`, `#ikaCrawlWine` at first; *now radio buttons `#ikaCrawl_<kind>`, below*) | `send-resources/ui/dialogs.ts` |
| `downloadText(filename, text, mimeType)` (`downloadJson` goes through it); `timestampedFilename(…, extension = "json")` | `send-resources/ui/data-transfer-ui.ts` |
| `PANEL.crawl` ("Crawl") in place of `crawlBuildingHelp`; `CRAWL_DIALOG`; `BUILDING_CRAWL.noDialog` names the new route | `send-resources/messages.ts`, `ui/panel.ts`, `features/building-help-crawler.ts` |

**Tests, and each seen red** (`break-fix.mjs` in the session scratchpad: one
piece taken out, one test file run, the file restored; `md5sum -c` OK for
all four sources):

- `auto-wine.test.ts`, `buildWineCsv` (+2): the exact text for two
  receivers with the source also configured as one — red with the source
  kept; a backtick in a name — red without the escape.
- `app.test.ts`, "Crawl with Wine ticked" (+3, inside "Auto Wine", to reuse
  its board and dropdown): scan, then the exact file — filename, type and
  text, read from the board the scan mock draws; nothing saved when the
  scan refuses; no scan and no file with no receiver. Both of the first two
  red with the scan wait taken out.
- `app.test.ts`, "the Crawl dialog" (+3): the panel's button reads Crawl
  and the dialog has both boxes — red with the old action on the button;
  nothing ticked → toast, nothing crawled — red without the guard; Building
  ticked → the help page saved — red without that line.
- `data-transfer-ui.test.ts` (+1): another extension — red with `.json`
  hard-coded.

**Known, not measured:**

- **Whether opening the Crawl dialog closes the game's Help page.** The
  dialog goes through the game's `createPopup`, as every settings dialog
  does; `#buildingDetail` is read only after Crawl is pressed. If the help
  page is gone by then, Building answers with its "open Help first" toast —
  the fallback would be to read the help page before the dialog opens.
- A scan that falls back to walking (model unreadable) ends in
  `backToCity`, which can reload the page; the file is then never saved —
  the same limit as Auto Wine's Start (§12).
- `maxSupply` is the same on every row by design; it is not split.

**What to try on the game:** Help > building details open on a building →
Crawl → pick Building → Crawl: the JSON file as before. Then Crawl → pick
Wine → Crawl (timers off): "Sync finished", then `ikariam-wine-….js` with
one row per receiving town; compare stock and consumption with the board.

**Changed the same day, at the user's request: one crawl per press, and a
list of crawls to grow.**

- **Radio buttons, not checkboxes** — "to keep several crawls from one
  press causing errors". One group (`name="ikaCrawlKind"`), none picked at
  first; Crawl with none picked → "Pick what to crawl." The checkbox-only
  choices above (building first when both ticked, boxes unticked) no longer
  apply. The user offered radio or a dropdown; radio was taken here (two
  choices, both visible at once).
- **Each crawl is declared once.** Its label is a key of
  `CRAWL_DIALOG.kinds` (`messages.ts`) — the dialog draws one radio per key,
  in that order, id `ikaCrawl_<kind>` (`crawlRadioId`), and
  `CrawlKind = keyof typeof CRAWL_DIALOG.kinds`. Its run is the entry of
  `CRAWLS: Record<CrawlKind, () => void>` in `app.ts`; `runCrawl` calls
  `CRAWLS[kind]()`. **A new crawl = one label + one run**; a label without a
  run fails to compile.
- **Seen red:** a third key added to `kinds` with no run →
  `error TS2741: Property 'army' is missing … Record<"wine" | "building" |
  "army", () => void>` (`app.ts:369`); `building` wired to a no-op → the
  Building test; the inputs back to checkboxes → the radio test, which now
  walks every key of `CRAWL_DIALOG.kinds`. (A first try at the compile check
  patched nothing — a quoting slip in a `node -e` one-liner — and was
  redone by hand.)
- Tests: 710, unchanged in number (the dialog tests were rewritten for the
  radios and the derived ids).

**Fixed the same day — the wine file missed towns.** The user: "the scan
seems not to take the last town of the board; the exported file has no last
town; Auto Wine Settings needs Load". Checked:

- **The scan reaches every town** (read from code, not measured on the
  game): `syncAllTowns` walks every `ownCity` in `relatedCityData`. A
  throwaway board test with three towns and three fetched responses
  recorded each town's own wine and drew all three Resource rows; it was not
  kept in the repo.
- **The cause was this round's own choice.** Crawl Wine took the receivers
  as saved (`loadReceivers`), while Auto Wine's Start re-measures them after
  the scan (`saveMeasuredReceivers`, Load then Save). A town never loaded
  into Auto Wine Settings — Wine/h 0 or empty — was left out of the file
  although the scan had just measured it. Crawl also checked for receivers
  before scanning, so a profile with none saved refused outright.
- **Fix, the user's choice ("like Start, Load + Save, then the file"):**
  `crawlWine` now scans, calls `saveMeasuredReceivers()`, then checks for
  receivers and writes the file. Like Start, it overwrites the saved Wine/h
  with the measured figures — so the settings dialog shows them without a
  Load. The source town (ticked Sender) is still left out, by the user's
  earlier choice — the likely reason the board's first town was missing too.
- **Tests** (`app.test.ts`, "Crawl with Wine picked", rewritten): REGRESSION
  — no receiver saved before, the scan measures M-Corinth, the file has its
  row and the receivers are saved; a refused scan saves nothing and changes
  no setting; with no town drinking, the scan runs, the no-receiver toast
  shows and no file is saved. Red without `saveMeasuredReceivers()`, and red
  with the receivers check back before the scan. 715 tests.
- **Still not measured:** whether each fetched response describes the town
  asked for on the live game; and the board's `CurrentCityId`
  (`game-api.ts`), which falls back to the selected town when the page's
  background is not the city view, so a scan from the island or world view
  may record every fetched town's resources on the selected one — read from
  code, not tried.

---

## 26. 22/10, later still: the panel's groups collapse

**Committed later as `e7f2acb` (docs `455047d`); in the 22/10 `dist/`
(grepped); not tried on the game.** The plan's write-up, in Vietnamese, is
§2.AB. 710 → 715 tests, 38 files;
typecheck (both configs) and prettier clean on every file touched.

**Chosen by the user** (two questions with options): each **group** of the
panel collapses on its own — not the whole window, not the Transport
Settings popup — and **the state is remembered** across loads.

| What | Where |
| ---- | ----- |
| `group(key, body)` takes a key of `PANEL.groups`, not the title text: the block carries `data-ika-group="<key>"`, its body sits in `.ika-group-body`, and a group stored as collapsed is drawn with `ika-group-collapsed` | `send-resources/ui/panel.ts` |
| `watchGroupTitles`: a click on `.ika-group-title` toggles the class and stores the collapsed keys under `ikaPanelCollapsedGroups` in the account store — next to the window's position and open state, and like them **unclassified, so out of the export** (chosen here). A `click` listener on the window content, as `watchNotificationSwitches` listens for `change` | `panel.ts` |
| `groupStyles`: pointer cursor, ▾ open / ▸ collapsed, the body `display: none`. In `panel.ts` beside `menuEntryStyles`, not in `styles.ts`, because `styles.ts` importing from `panel.ts` would close an import cycle (`panel.ts` imports `buildStyles`) | `panel.ts` |

All groups start open. The body is hidden, not removed, so code that finds
a control inside it (the Start Timer labels, the queue list) still does.

**Tests** (`ui/panel.test.ts`, +5), each seen red: every group open at
first; a title click folds the group and a second click opens it, the
others untouched, a label inside a folded group still updates — red without
`watchGroupTitles`; REGRESSION: a folded group stays folded after the panel
is built again — red when nothing is stored, and red when drawing ignores
what is stored; the CSS hides the body — red without the rule; the key is
not exported (`classifyKey` returns `null`). The first break of the "stored"
part produced invalid syntax and the test file did not load ("no tests") —
a mistake in the check, redone with a valid patch.

**Not measured:** the look on the game (the arrows, the spacing); the
queue's ten-row cap while the Queue group is folded — a box with no layout
keeps its old cap and the next redraw with the group open sets it again,
as when the window is closed.

**What to try on the game:** click each group's title — it folds and opens;
fold a few, reload — they stay folded; with Transport folded press nothing,
open it — the Start Timer label is right.

**Added the same day, asked for by the user: a button that folds the whole
window.** ▾ / ▸ in the window's header, beside ✕, folds it down to its title
bar (body and footer hidden) and back; it stays open and draggable, unlike
✕. Remembered across loads, as the groups are (chosen here, following the
user's "remember" for the groups).

| What | Where |
| ---- | ----- |
| `createWindow`'s new `collapsible` option: `.ika-window-collapse` in the header (▾ / ▸, tooltips `WINDOW_COLLAPSE_TITLE` / `WINDOW_EXPAND_TITLE`); `ika-window-collapsed` on the window hides `.ika-window-body` and `.ika-window-footer`; with `store`, kept under `ikaWindowCollapsed_<id>` — unclassified, out of the export, like the position. The two header buttons share one `<span>` so `space-between` keeps the title left. The drag now skips both buttons (it skipped ✕ only) | `core/ui/window.ts`, `core/messages.ts` |
| The panel passes `collapsible: true` | `send-resources/ui/panel.ts` |

**Tests** (`core/ui/window.test.ts` +5, `ui/panel.test.ts` +1), each seen
red: no button unless asked for; folds and unfolds, staying open — red when
the click changes nothing; stays folded after the window is built again —
red when the stored state is not read; the CSS hides body and footer — red
without the rule; pressing the button does not drag — red with the drag
guard back to ✕ only; the panel has the button and remembers — red without
`collapsible`. 715 → 721 tests.

The board bundle's own `tabs({ collapsible: true })` (jQuery UI, from the
original) is unrelated; `window.ts` is not in that bundle.

## 27. 26/10: two bug reports, lost and repeated shipments, Escape folds the window

**Committed as `fac13d6` (code and tests, 13 files in `src/`); this write-up
was not committed when written. In the 26/10 13:56 `dist/` (grepped, §1
Build); not tried on the game.** The plan's write-up, in Vietnamese, is
§2.AC. 721 → 735 tests, 38 files; typecheck and prettier clean on every
file touched.

### The 24/10 bug report (`SClone1`)

`sample/ikariam-bug-report-SClone1-2026-10-24-13-30-56.json` (gitignored).

- **198 × `reading 'apply'` in Empire Overview.** The board's click handler
  for the game's upgrade button built `upgradeSuccessCheck` only when the
  link carried `function=upgradeBuilding`, but subscribed it either way. The
  game's link is `?action=UpgradeExistingBuilding&actionRequest=…&cityId=…&position=…&level=N`
  — **no `function`** (measured in this report) — so it subscribed
  `undefined`, and §22's `isolatedSubscriber` wrapped that into a subscriber
  that threw on every later response. jQuery's own `Callbacks.add` skips
  anything that is not a function (jquery.js, the `isFunction` check in
  `add`); the wrapper did not.
  **Fixed twice:** `events().sub` returns early on a non-function
  (`empire-overview/events.ts`), and `render.ts` subscribes only inside the
  branch that builds the handler.
- **Shipments lost.** A switch to the source town that did not land is not
  sent again for 30 s (`ika_pendingTownSwitch`, §13); `gotoTown` threw
  meanwhile, and the runner drops a task after five throws in a row — five
  shipments from M-Clone1 were dropped. **Fixed, the user's choice of two
  (defer or drop):** `gotoTown` throws `TownSwitchPendingError`, and
  `handleSendResource` answers `defer` for it, so the task waits its turn.
- **Why the switch to M-Clone1 did not land is still open.** One case
  (20:29:37 in the log) is explained: the previous shipment's
  `backToCity("shipment sent")` reloads the page 1–3 s after its click, and
  the next task's switch was sent inside that window, so the reload took it
  away. The other (20:30:39) is not. The user also reports that a queue
  made in Transport Settings would not send, and "Scan, then set it again"
  made it work — not explained: Scan neither reloads the page nor touches
  the switch form.
- Measured in the same report: the upgrade response's `backgroundData` is
  `""` (confirms §20's inference); the `queueETA` value is a JSON string
  `{version, items:[{timestamp, cityName}]}`; `provideFeedback` after an
  upgrade is `{"location":1,"text":"Your order has been carried out.","type":10}`;
  no `actionRequest` value leaked (0 found). The report says the page's
  jQuery is 4.0.0 — not checked against the page.

### Logging a town switch

To find the open case above, `gotoTown` now logs the route it used
(`Switch to "<town>" sent through the game's form | the board's town name |
the dropdown`), and `watchTownSwitchResponses` (started in `app.ts`) logs
the server's answer to every `function=changeCurrentCity` request:
`Town switch answered: city id <id> -> [<entry names>] custom: <json>`, or
`(no custom)`, tokens redacted (`redactTokens`, now exported from
`core/ikariam/http.ts`) and cut to 400 characters.

First readings, from the 26/10 report below: at 12:44:58 a switch to
W-Athens was answered with `custom: ["reload", {"link": "?view=city&cityId=…`
and landed; at 12:44:20 a switch request for city id 297039 was answered
`[updateGlobalData, changeView, …] (no custom)` — not known what sent it or
what it means.

### My own mistake: one shipment sent eight times

To close the 20:29:37 race, the same round made `handleSendResource` wait
10 s after `backToCity("shipment sent")`. **Wrong:** the click reloads the
page within a second or two, the handler died in the wait and never
returned `done`, and the runner removes a task from the stored queue only
when its handler returns — so every new page sent the same task again. The
user's report of 26/10 (`sample/ikariam-bug-report-Smalldevil-2026-10-26-05-46-39.json`)
shows "W-Athens → C-Thebes, 6,820 wine" sent **eight times** between
12:45:04 and 12:45:36 (seven of 6,820, then 5,411 when W-Athens ran dry):
about 53,000 wine to C-Thebes for an order of 6,820. The test written with
it asserted the wait; the fake game does not reload on the click, so it
passed.

**Reverted:** the handler returns at once after the click again, and the
test now asserts it resolves with no timer after the click. Seen red with
`await sleep(10_000)` put back (`1 failed | 24 passed`). **The race it was
meant to fix is open again** — a safe fix has to persist the task's result
before anything waits for the page to leave, which means a change in
`TaskRunner`; not designed.

The user was told to check the queue for a leftover C-Thebes task from that
run; not known whether they did.

### Escape folds the Send Resources window

Asked for by the user: Escape folds and unfolds the window instead of
closing it, and the window is always on screen. **Chosen by the user**
(one question with options): the × button goes, the menu entry (and the
fallback button) fold too, and every load shows the window whatever an
older build stored.

| What | Where |
| ---- | ----- |
| `createWindow`'s new `alwaysOpen`: no × button, open on creation (ignores `rememberOpen` / `openByDefault`), `close()` and `toggle()` do nothing, Escape calls `toggleCollapsed()` instead of `close()` (still ignored while typing) | `core/ui/window.ts` |
| `GameWindow.toggleCollapsed()` — the fold button uses it too — and the `onCollapsedChange(collapsed)` option, called after either | `core/ui/window.ts` |
| The panel passes `alwaysOpen: true`; `togglePanel` (the menu entry) folds; the queue is redrawn on unfold (`onCollapsedChange`), and the status tick redraws only while unfolded | `send-resources/ui/panel.ts` |

`ikaWindowOpen_<id>` stays in storage from older builds; nothing reads it
for this window now, and nothing deletes it.

**Tests:** `core/ui/window.test.ts` +7 (always open, no ×; Escape folds and
unfolds; not while typing; `close()`/`toggle()` cannot hide it; open whatever
was stored; folded by Escape stays folded on the next load; the callback
fires from the button and the API). `ui/panel.test.ts`: four tests of the
old open/close behaviour rewritten for folding, +1 (Escape folds the
panel). Seen red: Escape back to `close()` → 3 failed; the panel without
`alwaysOpen` → 2 failed. 727 → 735 tests.

**Not measured:** whether Escape on the game also reaches the game's own
popups (the listener is on `document`, as before).

**What to try on the game:** Escape folds the panel to its title bar and
opens it again; the menu entry does the same; reload — the panel is there,
folded or not as left; no ×.

## 28. 26/10, later: Auto Wine picks its own source and skips towns that make their own wine

**Not committed when written; committed since as `1c41ce8` (docs
`1f631d4`) and pushed (checked 29/10). In the 26/10 16:22 `dist/`
(grepped, §1 Build); not tried on the game.** The plan's write-up, in
Vietnamese, is §2.AD. 735 → 783 tests, 38 files; typecheck and prettier clean on every
file touched (`town-cache.test.ts` was already off prettier's format at
`HEAD` and was not reflowed).

**Asked for by the user:** with no source town ticked, Auto Wine takes the
town making the most wine; and it only ships to a town that drinks more
than its island makes, production counting as 0 where it is not known, so
a town off a wine island is never mistaken for one. Added mid-round: with
no town making any wine, the source is the town whose stock lasts longest
at its own consumption. Then, asked for in the next turn, the two loose
ends of the first round (below).

**Chosen by the user** (four questions with options): the picked source is
**saved as the Sender** (ticked), not used for one run only; production
comes from **the board and the town cache** (the cache records it from now
on); Start picks **after its scan**, Save and Crawl Wine pick at once from
the figures on the page; a town on a wine island that still drinks more
than it makes is levelled on **the net figure** (drinks 800, makes 500 →
300/h).

### Where production comes from

Measured in the two bug reports of §27 (`producedTradegood`,
`tradegoodProduction` in the model the reports carry):
`producedTradegood` is a number, `1` on a wine island (`2`–`4` the other
goods); `tradegoodProduction` is a rate **per second** — a wine town read
`0.168`, 605 an hour. Empire Overview's board draws the same figure in the
wine cell's `span.production` (`currentResource.getProduction * 3600`,
`render.ts`), and leaves it **blank** off a wine island.

| What | Where |
| ---- | ----- |
| `modelWineProduction()`: `tradegoodProduction * 3600` when `producedTradegood` is wine (compared through `MODEL_RESOURCE_KEY.wine`, so `"1"` reads too), 0 for another good, null when the model carries neither | `core/ikariam/model.ts` |
| `TownStats.production` (optional): recorded by `recordCurrentTown` whenever the model answers; a snapshot without it reads as 0 | `send-resources/town-cache.ts` |
| `SEL.resTabWineProduction` = `td.resource.wine span.production`; `readWineBoard` returns `production` (blank → 0); `measuredStats` returns `{stock, consume, production}`, board first, then the cache | `core/ikariam/selectors.ts`, `features/auto-wine.ts` |

### Receivers

`buildWineTowns` levels each receiver on `netWineNeed` — what it drinks
(measured, else its Wine/h) less what its island makes — and **drops a
town whose need is not above 0**. Everything that plans goes through it:
`planWineRun` (Start, Save, Preview) and `buildWineCsv` (Crawl Wine's
`consume` column is the net figure now). `saveMeasuredReceivers` saves a
town only when what it drinks is above what it makes; it still saves what
the town drinks, and the plan subtracts production.

### Choosing the source

`chooseWineSource()`: among the towns with figures, the one making the
most wine (`by: "production"`); when none makes any, the one with the most
hours of stock at its own consumption (`by: "hoursLeft"`) — **not** the
largest stock; a town drinking none lasts forever, and among those the
larger stock wins; a town holding no wine is never picked that way. Ties
go to the first in `getTownList()`, **which sorts by name**.
`pickWineSource()` saves the pick with `saveSenders([town])` and says why
in the log and a toast (`AUTO_WINE.sourcePicked` /
`sourcePickedByStock`); null, with nothing saved, when nothing qualifies.

| Entry point | With no Sender ticked |
| ----------- | --------------------- |
| Start (`wine.autoRun`) | `runAutoWine(null)`: scans, then `pickWineSource()`, **before** `saveMeasuredReceivers` (which skips senders); nothing qualifies → `WINE_DIALOG.noSourceTicked`, nothing queued |
| Save (`wine.save`), Crawl Wine | `withWineSource` calls `pickWineSource()` at once |
| Preview (`wine.preview`) | previews from `chooseWineSource()` **without ticking it** — the dialog's Save writes the ticks back from the form |

`WINE_DIALOG.noSourceTicked` now reads "No town is ticked as a wine source,
and no town's wine figures are known" with what to do, since it is only
shown when there was nothing to pick from.

### The two loose ends, done in the next turn

- **The cache's projection is net of production.** `projectedStats` moves
  the stock by `consume − production` an hour: a town making more than it
  drinks fills up, to its storage when known; a stock already above its
  storage is never cut. The earlier note in that function said production
  was "deliberately not modelled" because wine towns were only sources —
  no longer true now that one drinking more than it makes is a receiver.
  That production stops at a full store is assumed, not measured.
- **The no-receiver toast names the towns that make their own wine.**
  `hasReceiversFor` counts a receiver only when its net need is above 0.
  With none left, `AUTO_WINE.allMakeTheirOwn` lists the towns (not the
  source, not a ticked Sender) whose island makes at least what they
  drink, both above 0; with none of those, the old messages
  (`noReceivers`, `onlyReceiverIsSource`, else `nothingToSend`).

### Tests

`core/ikariam/model.test.ts` +6, `town-cache.test.ts` +9,
`features/auto-wine.test.ts` +26, `app.test.ts` +8 and one removed
("Start says so, and does not scan, when no town is ticked" — the
behaviour the user asked to replace): 735 + 48 = 783. The board fixtures in both files
used to give every town a production of `+10`; they now leave it blank, as
the board does off a wine island, and take a figure where a test needs
one. The app tests drive Start, Save, Preview and Crawl Wine through the
registered actions; the no-source Start test draws the board **only in the
scan**, so a pick made before the scan finds nothing.

**Seen red, one break at a time, 25 in all** (a scratchpad script that
patches one line, runs the affected files and restores, `md5sum -c` after):
Start picking before its scan; Save/Crawl not picking; Preview not
picking; the board's production not read; an old snapshot's production
left undefined; the receiver filter off; levelling on the gross figure;
saved receivers not filtered; a tie going to the last town; no hours
fallback; most stock instead of most hours; no larger-stock tiebreak;
an empty town pickable; the pick not saved; the cache not recording
production; the projection dropping it; any island counting as wine; the
projection draining the whole consumption; no stop at storage; a stock
above storage cut; receivers that make their own wine still counted; no
new toast; senders listed; the source listed; a town drinking and making
none listed. **My own mistake:** the tiebreak test passed with its code
removed — the town list sorts by name, so the expected town came first
anyway; the fixture was changed and it went red.

**Not measured:** anything on the game; whether production stops at a
full store; a board in a language whose thousands separator is `.`
(`1.605` reads as 1.605 — already so for stock and consumption).

**What to try on the game:** untick every Sender in Auto Wine Settings,
press Start — after the scan, the town making the most wine is ticked (a
toast says which and why) and the run goes from it; a town on a wine
island making more than it drinks gets nothing; with only such towns left,
the toast names them.

## 29. 29/10: the queue in the game's notepad, shared between computers

**Not committed when written; committed since as `6d0c0a0` (docs
`b033eae`) and pushed (checked 29/10, evening). In the 29/10 18:32 `dist/`
(the user's build, grepped, §1 Build); not tried on the game.** The plan's
write-up, in Vietnamese, is §2.AE, which carries the full tables.
**Changed in §30:** the lease is gone (the parts below about it are
history), the format written is `Q2<fp>|…` (`Q1` still read), and the
upgrade claim comes before the building is opened — where this section
puts it, it made the game refuse the click. 783 → 880 tests,
39 files; typecheck clean (both configs); prettier clean on every file
touched except the three already off its format at `HEAD`
(`http.test.ts` was touched: the lines added were checked against
prettier's output, the file was not reflowed).

**Asked for by the user:** write the queue (shipments and building
upgrades) into the game's notepad so that another computer carries on with
it — written when an order is created, removed when it has run; Scan syncs
the notepad into the queue; as short as possible, the notepad holding 200
characters (the user's figure, not measured); and the conflict case:
computer 1 creates the queue, computer 2 runs some of it, computer 1 must
then know which orders already ran. Then, mid-round: "update the plan in
detail, and write full tests".

### The notepad, as captured by the user (s303-en)

- **Read:** opening the notepad sends `GET ?view=avatarNotes&…&ajax=1`. The
  box on the page is `#js_notesMessages` (class `notesTextBox`, no
  `maxlength`), and `|;>.@` saved and opened again came back unchanged.
  **The response body itself was never captured** — `findNotesText`
  searches every string in the response for HTML holding that box, and a
  response without it is an error, never an empty notepad.
- **Write:** `POST ?action=Diplomacy&function=saveAvatarNotes`, form
  `notes=…&ajax=1&actionRequest=…`. The answer is an **object**,
  `{"dataForJSCallback":[],"actionRequest":"<new token>"}` — not the
  usual array, and it does not echo the text. `ikariamRequest` (GET only,
  throws on anything but an array) could not send it, so `http.ts` gained
  `postIkariamForm`, sharing the request gap and the fetch/parse with
  `ikariamRequest` (split into `waitForRequestSlot`, `fetchJson`,
  `requireToken`; the 29 existing tests still pass). Its answer is not
  announced through `onResponse` — subscribers expect the array.
- The new token is kept as ours (`latestToken`), **not written into
  `ikariam.model`** — this module does not apply responses to the game.
  Whether the game refuses its own older token after our write is **not
  measured**; the claims below are placed with that in mind.

### Format

`Q1<fingerprint 2><machine 2><minute 3>|<entry>;<entry>;…`, every number in
base 36. Shipment `<id 2><from><to><resource><amount>` (`k735w99c` = id
`k7`, town 3 → 5, wood, 12000; `w v m g s` = wood, wine, marble, glass,
sulfur). Upgrade `@<town><slot><level>` (`@38l` = town 3, slot 8, up to
21). Towns are dropdown indexes, as the local queue already holds them; the
fingerprint is a hash of the dropdown's city ids in order, so a town
founded or renamed makes the notepad's indexes unusable rather than wrong.
21 shipments of 12000 fit (measured in a test); upgrades take 4–5
characters each. Anything not wholly in this format — the player's own
text, one bad entry — is `foreign` and left alone.

Shipments carry a shared two-character id, `noteId` on
`SendResourceTaskData`, given at the first sync and kept clear of ids in
the base and the notepad; when two computers picked the same id for
different shipments, the unsynced one gets a new one. Upgrades are known
by (town, slot, level). Building names are not written: an upgrade that
arrives from the notepad is named `Position <slot> <level>`.

### The merge

Each computer stores the **base** (`ikaQueueNoteBase`, per account,
exported as `runtime`): the entries as last agreed with the notepad.
`mergeEntries` is a pure three-way merge — in the base and missing on one
side means it ran or was deleted there, so it goes on the other side too;
missing from the base means it was added on one side, so it is copied to
the other; amounts take the side that moved from the base, the smaller
when both did. That is the user's case: computer 1's base still holds the
orders computer 2 ran, the notepad does not, so they are dropped here —
on page load, before the runner's first task. Order is not synced: each
side keeps its own and appends what the other added.

After a write, the base is what was written; **after a failed write it is
what the notepad said** — keeping the old base would bring back an order
another computer added and then ran (a test covers exactly that). Entries
that do not fit are in neither, so they are offered again next time. An
**empty notepad resets the base**, so a notepad cleared by hand reads as a
fresh start, not as every order having run elsewhere; the queue is cleared
in the tool.

### Claims

A shipment reloads the page the moment it is sent (`backToCity`, §27 — a
wait there once sent one shipment eight times), so a write after it would
die with the page and leave the order for another computer to send again.
The handlers therefore **claim** first: read the notepad, write it as it
will be once the action is done, leave the local queue as it is until the
handler returns. An action that then does not happen is put back by the
next sync (the local task differs from the base).

| Answer | Shipment | Upgrade |
| ------ | -------- | ------- |
| `go` — also when the notepad cannot be read or holds other text, and for Auto Wine | sends | clicks |
| `gone` — in the base, not in the notepad: ran elsewhere; dropped here | `done`, no form | `done`, no click |
| `changed` — part was sent elsewhere | `progress` with that amount, no form | — |
| `blocked` — another computer's lease | `defer`, no form | ends the town's turn |

Shipments claim after the town checks, **before the form opens**, for
`min(idle ships' cargo, what can be sent)`; the form re-reads the ships and
a different count is put right by the next sync. Before the form, because
the form carries the game's token and the handler counts every submit
click as sent. Upgrades claim **just before the Upgrade button is
clicked** (and before the last "already building" look): claiming when the
building is opened would cost two writes per lap for every town short of
resources. If the game did refuse the button's token after our write, the
upgrade would not start and the entry stays (no loss).

All reads and writes — syncs and claims — run one at a time.

### On the page

- `start()` ends with `startQueueNoteSync(runnerWanted)`. The runner's
  `canRun` is now the tab lock **and** `queueNoteAllowsRunning()`: false
  until that sync is over (however it ended) and while another computer
  holds the lease.
- `TaskQueue` takes an `onChange` callback and `saveAutoBuild` calls the
  same listener (`setQueueChangeListener`); `queueChanged` syncs 2 s after
  the last change, skipping changes the notepad does not carry (Auto Wine,
  upgrade laps) and the module's own writes.
- Scan (`build.scan`) syncs after a scan that ran, and offers to replace a
  foreign notepad (`confirm`).
- Switching a timer on (`startRunner`) syncs to take the lease.
- The lease: this computer's two-character id lives in `localStorage` as
  `ikaQueueNoteMachine`, unprefixed and never exported (`classifyKey`
  returns `null`) — imported elsewhere it would make two computers one.
  Taken when the runner is wanted and the lease is free, another's is 10
  minutes old, or ours is 3; another's fresh lease keeps the runner idle
  and is looked at again every 2 minutes. It is not released on drain (the
  page reloads straight after), so the other computer waits up to 10
  minutes.
- Toasts once a page: notepad holds other text, entries did not fit. Page
  load only logs.

### Tests

`queue-note.test.ts` 71 (new; the notepad is faked through mocks of
`readAvatarNotes` / `saveAvatarNotes`, the dropdown and storage are real;
the two-computer case swaps `localStorage` between "computers"),
`http.test.ts` +9, `send-resources.test.ts` +6, `auto-build.test.ts` +4,
`app.test.ts` +6, `data-transfer.test.ts` +1. `app.test.ts` mocks
`queue-note` as a whole: it counts timers, and the module's 2 s timer would
throw every count off.

**Seen red, one break at a time, 46 in all** (`break-note.mjs` in the
scratchpad patches one line, runs the test file that guards it, restores;
`md5sum -c` after: 0 files differ): 28 in `queue-note.ts`, 4 in `http.ts`,
4 in the shipment handler, 2 in the upgrade handler, 5 in `app.ts`, one
each in `state.ts`, `task-queue.ts`, `data-transfer.ts` — the list is in
plan §2.AE part 8. **My own mistake:** the first failed-write test passed
with "base = what the notepad said" removed — in its scenario the old
base equalled the notepad; a test for the case it guards (an order added
and then run elsewhere between two syncs) was added and is red without it.
A gap found while re-reading, fixed in the same round: a claim that met
another computer's lease stopped the runner but started no recheck.

**Not measured:** anything on the game; the `view=avatarNotes` response
body; the 200-character limit; whether the game refuses its own older
token after our write; whether logging in on computer 2 ends computer 1's
session; whether the extra requests (a read per page load, a read and a
write per order run) draw the game's attention.

**What to try on the game:** on computer 1, queue two or three shipments
and a few upgrades → the notepad shows a `Q1…` line; on computer 2, press
Scan → the queue appears; run one order there → the notepad loses it;
reload computer 1 → that order leaves its queue before anything runs. With
both computers' timers on, the second one logs that another computer runs
the queue.

## 30. 29/10, evening: computer 2's bug report — upgrades refused; the lease removed

**Not committed when written; committed since as `94d359e` (docs
`71d5379`) and pushed (checked 30/10). Not built when written — the 29/10
18:32 `dist/` does not hold it (grep `FORMAT_ONE` / `Q2`: 0), and that
build has the bug below; the 30/10 10:26 build does (`FORMAT_ONE`: 2,
`ikaQueueNoteMachine`: 0). Not tried on the game.** The plan's write-up, in Vietnamese, is §2.AF.
880 → 864 tests, 39 files; typecheck clean; prettier clean on every file
touched.

### The report

`ikariam-bug-report-Smalldevil-2026-10-29-13-10-32.json`, sent through the
chat (200 log lines, 19:37:40 → 20:10:22 local). The user queued on
computer 1 and played on computer 2; the report is computer 2's (the
upgrade's name, `Position 6 20`, is the placeholder only a computer that
received it from the notepad gives).

- The sync works: every load logs "Notepad on page load: 2 entries in it".
  One "Failed to fetch" (20:10:19) was a keep-alive reload cutting the
  request; the next load read it.
- **The bug:** 19:38–19:48 "M-Eretria is already building" (right); from
  19:50, **ten laps in a row** "Position 6 20 in M-Eretria: clicked
  Upgrade but no building site appeared". Slot 6 of M-Eretria (297042) is
  the Tavern (a ▲ trace of 28/10). The 24/10 and 26/10 reports have no such
  line.
- 19:37:40–43: the switch to M-Eretria did not land and the upgrade task
  was dropped after five throws in four seconds — §27's open switch case;
  the saved entry stays.
- The Empire Overview errors in the report (ResizeObserver ×151, `maxSci`,
  `reading '0'`, `infoBox`) all predate 29/10 and were **not analysed**.

### Cause

**The user's facts: `actionRequest` belongs to the login session, and the
game does not let one account be logged in on two computers at once.** So
while computer 2 ran, nothing but its own session could make its token
stale — and §29's upgrade claim wrote the notepad **just before the
click**. `saveAvatarNotes` answers with a new token; the Upgrade button's
link (`?action=UpgradeExistingBuilding&actionRequest=…`, measured in §27)
still carried the one from when the building was opened, and the game
refused it. No "Notepad not updated before acting" line, so the write went
through. **Inferred from the log** — the report holds no game response to
the click.

The user first thought the two computers' differing tokens caused it;
they cannot, since the two are never logged in together. The same fact
makes the lease **useless** (two computers never run at once) and
**harmful** (the computer switched to waited up to ten minutes; the lease
was rewritten every ~3 minutes, each write staling the page's token).

### Chosen by the user (two questions with options)

- **Claim before the building is opened**, not "push the new token into
  the page": the building's view, opened after the write, comes with the
  token the game now expects. The cost: a town short of resources costs a
  claim per lap (the next sync writes the entry back), and the page's own
  token still goes stale after each write of ours.
- **Remove the lease.**

### Changes

- `features/auto-build.ts`: `claimUpgrade` runs right after the
  "already building" check on arrival, before the building is clicked open
  (it was just before the Upgrade button); no `blocked` branch. The comment
  cites this report.
- `queue-note.ts`: the lease is gone — `NoteLease`, `minuteStamp`,
  `leaseAgeMinutes`, `leaseHeldByOther`, `nextLease`, the `LEASE_*`
  constants, `machineId` / `ikaQueueNoteMachine`, `ClaimResult`'s
  `blocked`, `SyncOptions.wantLease`, `SyncResult.leaseHeldByOther`, the
  recheck interval, `queueRunnerStarted`. `queueNoteAllowsRunning()` is now
  just "the page-load sync is over".
- **Format 2:** `Q2<fingerprint 2>|<entry>;…` (a 5-character header, was
  10). **Format 1 is still read** — `Q1<fp><machine 2><minute 3>|…`, the
  lease skipped — and the first sync writes it back as `Q2` with the same
  orders, so the notepad already on the game carries over. The header is
  checked for its length and for base-36 characters in either format.
- `features/send-resources.ts`: no `blocked` branch.
- `app.ts`: no `queueRunnerStarted` in `startRunner`;
  `startQueueNoteSync()` takes nothing; `runnerWanted` (split out in §29
  only for the lease) is back inline in `syncRunnerToFlags`.
- `ikaQueueNoteMachine` stays in both computers' `localStorage`, unread;
  not deleted.

### Tests

880 → 864 (−16): `queue-note.test.ts` 71 → 60 (13 lease tests out —
seven on the lease itself, five sync / claim / page ones, the `00` header
one folded into the header test; two in — format 1 read, format 1 written
over as format 2 with its orders; bad headers of both formats added to the
existing `foreign` test), `send-resources.test.ts` 31 → 30,
`auto-build.test.ts` 25 → 24 (now **REGRESSION: claims before the building
is opened**, counting opens at claim time; `gone` neither opens nor
clicks; a building town claims nothing), `app.test.ts` 68 → 66,
`data-transfer.test.ts` 34 → 33.

**Seen red, 40 breaks** (`break-note.mjs`: the nine lease breaks out,
three in — format 1 not read, header not checked, the building opened
before the claim; `md5sum -c` after: 0 files differ).

**My own mistakes:** the format-1 test first expected no write when the
orders had not changed — wrong, `Q2` text differs from `Q1` text, so the
first sync writes, which is what we want; the expectation was fixed. A
`noteText(…, null, "zz")` call left on the old signature passed for the
wrong reason (the fingerprint became `null`); typecheck caught it.

**Still open (the trade-off chosen above), not measured:** after each
write of ours (claims, syncs after a change) the page's token goes stale —
a manual click right after one may be refused. The shipment claim (§29)
sits before the form opens and the upgrade claim now before the building
opens; both rely on the game opening a view while the page holds the old
token — not measured. `saveAvatarNotes` still takes any object answer as
written.

**What to try on the game (after a rebuild):** with an upgrade in the
notepad, let Auto Build run a lap in a town with the resources → "Finished
upgrading", the slot turns to a building site, the notepad loses the
entry. Send a shipment → it arrives, the notepad's amount drops. Switch
computers and log in → the queue runs at once, no wait. A notepad still
reading `Q1…` → `Q2…` after the first load, with the same orders.

## 31. 30/10: Transport Settings shows the From town's stock beside each amount

**Not committed when written. In the 30/10 10:26 `dist/` — not built in
this session, built after the last source change (10:12); grepped
`transporterSendStock` in `Ikariam Send Resources.user.js` and
`extension/page/send-resources.js`. Not tried on the game.** The plan's
write-up, in Vietnamese, is §2.AG. 864 → 871 tests, 39 files; typecheck
clean; prettier clean on every file touched.

**Asked for by the user:** in Transport Settings, once a From town is
picked, show each resource's stock beside its amount field; once rows are
queued, show the stock less those rows with each figure — stock 1834 and
two rows of 500 and 100 read `1234 (1834-500-100)`. The stock is the one
in storage, as saved after Scan.

### Where the stock comes from

Send Resources' own town cache (`town-cache.ts`) holds wine only, and the
fast Scan path does not record the other stocks. All five, for every town,
are only in **Empire Overview's saved towns**: `localStorage`
`***<account>***cities` (`empireKeyPrefix`, `src/core/storage.ts:84`),
keyed by city id, each with
`_resources.<wood|wine|marble|glass|sulfur>._current`. The board's
response hook records every town Scan fetches
(`empire-overview/game-api.ts` ~550–565, `updateGlobalData` →
`updateCityData`) and `database.Save()` writes the whole table
(`empire-overview/database.ts:189`). The scripts share no module, only
`localStorage`; `readStoredStock` reads that key, `JSON.parse` in a `try`.

**What the figure is, read from the code (not measured on the game):**
`Resource.project()` (`empire-overview/models/resource.ts:39`) runs when
the board starts and every second (`models/city.ts:115`), adding
production and taking off consumption into `_current`. The saved figure
is the board's **estimate at its last save**, not exactly Scan's. We do
not project it any further.

### On screen

- Each amount row has a third cell, `<span class="ika-send-stock"
  id="transporterSendStock_<resource>">` (`ui/dialogs.ts:196`); the grid
  went from `65px 1fr` to `65px 150px auto`, the box from `width: 260px`
  to `min-width: 260px; width: max-content`.
- **Nothing queued** from that town of that resource: the stock alone,
  `1,834`.
- **Rows queued:** `<left> (<stock>-<row 1>-<row 2>…)`, e.g.
  `1,234 (1,834-500-100)` (`SEND_DIALOG.stockLeft`, `messages.ts:131`),
  through `formatInteger` like the dialog's other figures. `left` can go
  negative when the queue ships more than the stock.
- **No figure:** `—` (`SEND_DIALOG.stockUnknown`) — no key (the board
  never ran for this account), the town not in the table, or broken or
  non-numeric data.
- The hover title (`stockTitle`) says what the figure is.

**Rows taken off:** every `sendResource` task whose `origin` is the From
town and whose `resource` matches, **Auto Wine's included** — they leave
from there too. Each counts its current `amount`, so a partly sent row
counts what is left of it.

**Redrawn on:** a From change (a `change` listener on
`#transporterSendFromTown`, `ui/dialogs.ts:220`) and every
`renderResourceTable` (`ui/dialogs.ts:111`) — Add, Remove First / Last,
and moving a row (`app.ts:459`, 502–515). **Not** when the runner ships
while the dialog is open.

### Changes

- `game-state.ts:121`: `readStoredStock(accountName, cityId, resource)`
  — an integer (floored) or `null`; `EMPIRE_CITIES_KEY = "cities"`; the
  comment says why the board's data is read.
- `ui/dialogs.ts`: `renderSendStock()` (exported), `stockFieldId()`, the
  third cell, `.ika-send-stock`, the `change` listener, the call in
  `renderResourceTable`.
- `messages.ts:129–135`: `stockUnknown`, `stockLeft`, `stockTitle` in
  `SEND_DIALOG`.

### Tests

864 → 871 (+7). `game-state.test.ts` 8 → 11 (`describe("readStoredStock")`,
line 93): reads by city id and floors; `null` for a town, resource or
account not saved; broken or odd data gives `null` without throwing.
`app.test.ts` 66 → 70 (`describe("stock beside each amount")`, line 280,
inside "the Transport settings dialog"): the stock and a dash; follows the
From picker (it opens on the first town by name); takes off the rows of
the same town and resource, showing each; redraws on Add / Remove Last.

**Seen red, 9 breaks** (`break-stock.mjs` in the scratchpad): no floor,
no number check, a fixed account, no origin filter, no resource filter,
no `change` listener, `renderResourceTable` not calling `renderSendStock`,
a blank instead of `—`, always the bracketed form. `md5sum -c` after:
`game-state.ts: OK`, `ui/dialogs.ts: OK`. Run again 30/10: `39 passed
(39)`, `871 passed (871)`, `9/9 red`.

**My own mistakes:** three tests first failed because I assumed the
dialog opens on W-Athens; `getTownList()` sorts by name, so the first town
is M-Corinth. The tests now pick the town (`pickFrom("0")`); the code did
not change. In `break-stock.mjs` the `tableSilent` patch first did not
apply (green for patching nothing); fixed, now red. **The first report to
the user said "`—` until Scan has run" — not quite**, see below.

### Still open, not measured

- **A town in the table with no figure yet shows `0`, not `—`.**
  `FetchAllTowns` (`empire-overview/game-api.ts:1715`) creates every own
  town from the page's `relatedCityData` with `new Resource(...)` at
  `_current = 0` (`models/resource.ts:12`), before Scan fetches anything.
  A town neither scanned nor visited since the board was installed is
  saved as `0`, and the dialog shows `0`. The saved data cannot tell it
  from a real empty store (`_currentChangedDate` is set at creation too).
  Read from the code, not measured. **Not fixed — waiting on the user.**
- `stockTitle` ("as saved at the last Scan") is not quite right: the
  figure is the board's estimate at its last save (above).
- The layout (third column, box width) has not been seen in the real
  popup; happy-dom does no layout.
- Not measured on the game that `***<account>***cities` holds all five
  resources for every town after Scan; traced through the code only.
- With the Empire Overview board off: `—` everywhere, or old figures if
  the key is left from before.

**What to try on the game:** Scan, open Transport Settings — each cell is
the From town's stock (compare with the board). Change From — the figures
change. Add 500 and 100 wood from one town — the wood cell reads
`<stock − 600> (<stock>-500-100)`. Remove Last — one row left. Check the
box does not overflow or wrap.

---

## 32. 02/11: town switches that do not land, and a log for them

Not committed when written; committed since as `9cfdc97` (docs
`d643967`), pushed (checked 05/11); in the 05/11 17:15 `dist/` (grep
`ikaTownSwitchTrace`: 1). Not tried on the game. The Vietnamese write-up is
`improvement-plan.md` §2.AH. 871 → 882 tests, 39 files; typecheck clean
(both configs); prettier clean on every file changed except
`http.test.ts` (off its format at `HEAD` already, not re-checked).

### The report

`sample/ikariam-bug-report-Smalldevil-2026-11-02-08-04-06.json`
(userscript Send Resources `21.0.0`, s303-en; 18 bug groups, 66
occurrences; 200 log lines from 30/10 17:30:29 to 02/11 15:04:04, in the
browser's time, which matches `firstAt` at +07).

- **30/10: the switch to M-Eretria did not land four times** (11:43
  from M-Rhodes, 16:10 from M-Argos, 16:58 from M-Syracuse, 17:05 from
  M-Corinth), all upgrade tasks; `gotoTown(…) timed out` for M-Argos at
  15:23, M-Corinth at 16:56 and 17:29, M-Eretria at 16:58 and 17:05.
  Each context has `town` = `modelTown` = the old town. **The log does
  not reach back to them** — the last error is 17:29:44, the oldest line
  17:30:29 — so the `Town switch answered` lines §27 waited on had rolled
  out of the 200 lines.
- **New, 02/11 15:03:** Auto Wine's Start scanned 9/9 towns in 8.3 s,
  then switched to W-Athens (297034). The server answered
  `[updateGlobalData, updateViewScriptData, updateTemplateData,
  provideFeedback, popupData, removeIngameCounterData, ingameCounterData,
  updateBacklink] (no custom)` — **no reload**; every other answer in
  the log is `["reload", …]`. At 15:03:16 the page loaded again (the log
  does not say why) still in C-Thebes; for 30 s every shipment from
  W-Athens deferred ("did not land (now in C-Thebes)"), the runner rested
  60 s, and at 15:03:41 the switch went again, reloaded and landed; four
  shipments sailed (8060, 3 × 8680 wine). About 32 s lost, nothing lost
  or sent twice. **The user saw the same thing without the recovery:**
  the queue looped until they switched to the source by hand; they cannot
  reproduce it at will.
- **§30 worked once:** 30/10 17:51:33 `Start upgrading Warehouse 19`,
  17:51:38 `Finished upgrading Warehouse 19`, the notepad 14 → 13
  entries. One run, one computer; the report does not name its build.
- **Measured:** `environment.pageJQuery` is `4.0.0`
  (`page.jQuery?.fn?.jquery`, `src/core/bug-report.ts:357`), which §22
  had as unknown. The board still runs its own `2.2.4` (Empire Overview's
  bug contexts), so §22's reasoning on `$.Callbacks` stands.
- **Not analysed:** `parseCulturalPossessions` throwing `reading '0'` on
  the `culturalPossessions_assign` view (26/10, 29/10 ×2; caught by
  `parseViewData`'s try, the board carries on); `maxSci` null in
  `getResearchTip` (26/10 ×2); paired "Script error." lines (~38,
  cross-origin, ignored as in §16); four failed notepad reads on 02/11
  14:59–15:00, then fine; `city id 297039 -> not a response array:
  undefined` at 15:01:13.

### Why the queue loops — read from the code

`gotoTown` sends the game's form and waits up to 15 s for the town name to
change; it only expects a `reload` answer. An answer without one leaves
the page where it was; for `SWITCH_LANDING_WINDOW_MS` (30 s) every
shipment from that town defers (`features/send-resources.ts:129-131`),
the whole queue defers, the runner rests 60 s, and the switch is sent
again. If the server keeps answering that way, it never ends; a switch by
hand makes `gotoTown` find itself in the town and the queue runs.

**Hypothesis, not measured:** the page's `actionRequest` had gone stale.
The tool's own requests (Scan, the notepad) use the tool's token and on
purpose never write the new one into the page (`http.ts`, top of file);
§30 met exactly this with the Upgrade button after a notepad write. The
15:03:10 answer carried `provideFeedback`, whose words the log did not
keep. **It does not all fit:** the resend at 15:03:41 landed right after a
notepad read (15:03:40), so which request staled the token is not known.

### Chosen by the user

"I cannot reproduce it, it happens now and then — build a logging
mechanism", then, mid-turn: **"keep the log short, only the main events,
so it does not fill the storage"**. The first version kept whole
responses (up to 20,000 characters × 10); it was cut down in the same
turn.

### Changes

| Change | Where |
| ------ | ----- |
| `tokenTag(token)`: FNV-1a 32-bit hash in base 36, `#…` — tells two tokens apart without carrying either; cannot be turned back | `core/ikariam/http.ts:593` |
| `pageModelToken()` (the game model's token — what the page's form sends) and `toolNewestToken()` (the newest one the tool's requests were answered with); `actionRequestToken()` behaves as before | `http.ts:149`, `:164` |
| **The tool's request trace** `ikaToolRequestTrace`: every `ikariamRequest` / `postIkariamForm`, success or failure, writes **one line** — `15:03:08 view=townHall&cityId=297038 #a>#b`: time, `view` / `action` / `function` / `cityId`, tag sent > tag received; a failure is `#a failed: <≤ 60 chars>`. The newest **10** kept | `http.ts:632`, `recordToolRequest` `:648` |
| **Town switches that did not land** `ikaTownSwitchTrace`, the newest **5**: `at`, `kind`, `target`, `pageTown`, `answer` (the log's one-line summary, tokens out), `tokens` (`sent #…, page #…, tool #…`), `toolRequests` (the last 5 lines) | `http.ts:675`, `recordTownSwitch` `:704` |
| Recorded in three places: an answer **without a reload** (`ajaxComplete` on `changeCurrentCity`); **not in the town after 15 s** (`waitFor` throws); **reloaded into another town** — once per switch (`traced` in `ika_pendingTownSwitch`), however many queued tasks come by | `navigation.ts:379`, `:292`, `:243` |
| Log line on sending: `Switch to "X" sent through … (page token #…, tool's newest #…)`. The answer's line gains `feedback: type N "<text, ≤ 120 chars>"` and `(sent #…, tool's newest #…)`. `describeSwitchAnswer` became `readSwitchAnswer` (the line, whether it reloads, the token sent) | `navigation.ts:281`, `:424` |
| Bug Report: `gameData.townSwitches`, `gameData.toolRequests` | `send-resources/diagnostics.ts:181–183` |
| Both new keys in the `diagnostics` group | `core/data-transfer.ts:83–84` |

**Size, estimated from the caps in the code (not measured):** about 1 KB
per switch record (an answer line of up to ~460 characters and five
request lines) × 5, plus ten request lines of ~70 characters — around
6 KB. The 200-line log (`loggerInfo`, capped at 100,000 characters) is
unchanged; a switch line grows by ~40 characters.

### Tests

871 → 882 (+11): `http.test.ts` 38 → 44 (one tagged line per request,
no token in it; a failed request; the newest 10; tags stable and
distinct; a switch record with the right fields and no token; the newest
5, five request lines each), `navigation.test.ts` 35 → 39 (an answer
without reload: feedback and tags in the log, a record, no token; an
answer with reload: no record; 15 s timeout: a record; reloaded into
another town three times: one record), `app.test.ts` 70 → 71 (Bug Report
carries both traces), `data-transfer.test.ts` (an existing test now lists
both keys).

**Seen red, 12/12** (`break2.py` in the scratchpad: patch one line, run
the matching test file, restore; `md5sum -c` after: 4 files `OK`): no
request recorded, each of the three caps (10, 5, 5) raised, the error not
cut or redacted, a tag that is the token itself, a reload answer
recorded, a no-reload answer not recorded, the summary line dropped,
`traced` ignored, `toolRequests` out of Bug Report, a key unclassified.
Before the cut-down, the timeout record's `kind` was checked too — red.

**My own mistakes:** two tests first failed because the watcher installs
once per module and an earlier test had installed it — fixed with
`vi.resetModules()` and a fresh import. One change was redundant (adding
the sent token to the log line's redaction set — the line never holds the
request); nothing went red without it, so it was dropped.

### Still open, not measured

- Everything on the game. Whether the switch request
  (`ajaxHandlerCallFromForm`) shows its `actionRequest` in
  `settings.data` to the page's jQuery is not known — if not, the `sent`
  tag is `-`.
- The cause of either kind of failed switch; no behaviour was changed.
- The size is an estimate.

**What to try on the game** (after a rebuild, both userscripts
reinstalled): play as usual; when a switch does not land (the queue sits
in the old town, looping), press **Bug Report** — no hurry, the last five
are kept — and put the file in `sample/`. Read
`gameData.townSwitches[].answer` (what the game said), `tokens` (whether
the page's token differs from the tool's), `toolRequests` (which request
came just before).

---

## 33. 05/11: Crawl Wine writes every town; a cross-account wine split; Import in Auto Wine Settings

Not committed when written; committed since as `8bf7308` (docs
`7816bdf`), pushed (checked 05/11, evening); the 05/11 19:09 `dist/` holds
part 4 too (grep `made by tools/wine-transport.js` 2 / 2). As written:
the 05/11 17:15 `dist/` (the user's build)
holds parts 1 and 3 but not part 4's wording (§1, Build) — rebuild. Not
tried on the game. The Vietnamese write-up is `improvement-plan.md`
§2.AI. 888 → 907 tests, 39 files; `tsc --noEmit` = 0; prettier clean on
the 8 changed files in `src/` and on `tools/wine-transport.js`.

### 1. Crawl Wine missed towns

**Reported:** "I want to crawl every town but towns are missing"; then,
"M_Devias is not the source … the main fault is still that it does not
crawl every town but the source". Asked for: **every town of the account
but the source; `consume` 0 when it drinks none; `maxSupply` the source's
figure.**

**Measured in the first six crawl files** (09:20:22–09:25:53): 3–5 rows
each; against the old `dump.js` sample, each account lacked one town
(Quảng Nam M-Tamky, Saigon M-District1, Dark Lord M_Lorencia, Illidan
M_Azshara, Kael M_Fenris Isle).

**Why, read at `HEAD`:** `buildWineCsv` wrote only the towns Auto Wine
would ship to — the saved receivers less the source, less any town
`buildWineTowns` drops for a net need ≤ 0. The receivers come from
`saveMeasuredReceivers`, which leaves out ticked senders, towns whose
island makes what they drink, and towns with neither a figure nor a saved
Wine/h. And `crawlWine` saved nothing when `hasReceiversFor` found no town
in need.

**Chosen by the user** (asked first): the source **"found as Auto Wine
finds it"**; `maxSupply` **stock less one hour** (unchanged); `consume`
**"as Auto Wine has it"**.

| Change | Where |
| ------ | ----- |
| `buildWineCsv` walks `getTownList()` (sorted by name) and leaves out **only** the source. `stock` = the measured stock, else `0`; `consume` = `max(0, netWineNeed(...))` — drinks less the island's production, the saved Wine/h with no figure, else `0`. `maxSupply` unchanged (`getSourceSupply`) | `features/auto-wine.ts:428` |
| `crawlWine(fromTown \| null)`: scan → `fromTown ?? pickWineSource()` → toast if none → `saveMeasuredReceivers()` → file. The `hasReceiversFor` gate is gone: every crawl saves | `app.ts:391` |
| The `wine` crawl: none ticked → `crawlWine(null)`, picked **after** the scan as `wine.autoRun` does; ticked → `withWineSource` as before. It used to pick **before** the scan, from older figures | `app.ts:484` |

**The user's second crawl** (09:48–09:52, a build not made in this
session) has the missing towns: Dark Lord 3 → 5 rows (M_Lost Tower, and
W_Noria at `consume 0`), Illidan 3 → 5, Kael 3 → 5, Quảng Nam 4 → 6,
Saigon 4 → 6, Arthas 5 → 5. Each still lacks exactly one town — its
source.

**Tests:** `auto-wine.test.ts` — "writes no wine-crawl row…" became
"writes a wine-crawl row with consume 0…" (line 428); the sample test's
rows now follow the town list's order; a **REGRESSION** test (line 804: a
ticked sender other than the source, a town drinking none, a town never
saved as a receiver all get rows) and line 835 (no figures: stock 0, the
saved Wine/h or 0). `app.test.ts` — "says so … saves no file" became
"still saves every town but the source…" (line 1152); new "picks the
source after the scan…" (line 1177: before the scan M-Corinth looks like
the wine maker, after it W-Athens does → W-Athens is ticked and absent
from the file). **Seen red 6/6** against the `HEAD` sources (the two fixed
files copied to the scratchpad, `git show HEAD:` put in place, the two
test files run: `6 failed | 124 passed`, then copied back; `cmp` matched).

### 2. `tools/wine-transport.js` — the split across accounts

It started as the user's `sample/dump.js` (294 lines, gitignored). **The
goal, in the user's words:** every town of every account runs out of wine
at the same moment; an account with more than it needs keeps the rest at
its source.

**The original overdrew its supply — measured:** `add = max(0, t·consume −
stock)` with `t = (Σstock + supply) / Σconsume`, exactly the draft
`wine-distribution.ts:20-25` calls wrong. On `wine-distribution.test.ts`'s
seven towns with 31000: `used 37271, unused -6271`; one full town and one
empty, 1000 supply: `used 3000, unused -2000`. It also read a `group`
column where Crawl Wine writes `account`, so every town fell into group
`undefined`.

**How it splits now:**

1. Each account alone: the level its supply lifts its towns to, by
   **water filling** as `distributeWine` does (towns sorted by hours left;
   one already past the level stays out) — `waterFillingLevel`.
2. **The common target is the lowest** of those levels (wine does not move
   between accounts); the account that set it is printed.
3. Every account tops its towns up to that target: `floor(max(0,
   T·consume − stock))`, the flooring remainder +1 by largest fraction to
   towns still below, never past `maxSupply`. The rest **stays at the
   source** (`Kept at source`).
4. A town already past the target gets 0 and runs dry later ("already
   past the target"); `consume 0` is "drinks none".

**Reading:** every `ikariam-wine-*.js` in `input-wine-transport/` beside
the script (missing folder → its path is printed, nothing else). The text
between the backticks, `escapeTemplateLiteral` undone, CRLF accepted,
grouped by the `account` column. **One account in two files → the newest**
by the time in the name (the user's choice), with a warning; a name
without a time (the browser's "… (1).js") falls back to `mtime`.

**Writing:** `output-wine-transport/` (created when missing), **one file
per account read**, including an account with nothing to send; flag `wx`,
a clash gets `-2`, `-3` — nothing is overwritten. Name
`ikariam-wine-transport-<account>-<UTC>.json`:

```json
{
  "kind": "ikariam-wine-transport",
  "version": 1,
  "account": "Saigon",
  "createdAt": "2026-11-05T10:07:46.885Z",
  "crawlFile": "ikariam-wine-Saigon-2026-11-05-09-48-43.js",
  "targetHours": 1980.73,
  "shipments": [{ "town": "S-District3", "wine": 21728 }, …]
}
```

`shipments` holds only towns getting more than 0, **fewest hours left
first** (at crawl time). `account` is the CSV's own name, not the
file-name-safe one.

**Measured on fixtures in the scratchpad:** the seven sample towns →
74.86 h, 31000/31000, M-Syracuse +0 (as `wine-distribution.test.ts:61-67`
expects); Poor (1000) + Rich (10000) → 5 h set by Poor, Rich keeps 9000;
a duplicate account, CRLF, and names holding `` ` `` and `${` read right;
the literal CSV strings of `auto-wine.test.ts:787` and `app.test.ts:936`
read right; three runs → 18 files, none overwritten.

**Measured on the six real crawl files of 09:48–09:52** (copies in the
scratchpad): target **1980.73 h**, set by Arthas Menethil.

| Account | Supply | Sent | Kept at source |
| ------- | ------ | ---- | -------------- |
| Arthas Menethil | 108651 | 108651 | 0 |
| Dark Lord | 349554 | 19263 | 330291 |
| Illidan | 223836 | 0 | 223836 |
| Kael | 280268 | 181672 | 98596 |
| Quảng Nam | 258663 | 149192 | 109471 |
| Saigon | 241531 | 41680 | 199851 |

**Crawl-time skew — measured, not corrected:** each file is a snapshot at
its own crawl time, so the target counts from each account's crawl. The
six were ~0.09 h apart against a ~1980 h target — ~0.005 %. No time
adjustment was added; the user did not ask for one.

**Backups** (this session's scratchpad, not in the repo): the original,
5016 bytes, `dump.js.backup`; the cross-account version, 9952 bytes,
`dump.js.backup-levelling`.

### 3. Import in Auto Wine Settings

**Chosen by the user:** the source **picked as Auto Wine picks it, at
import** (the crawl file does not name it); the file format **"your
call"** (JSON); **whole ships**; after the import, **queue and switch
Transport on**.

| Change | Where |
| ------ | ----- |
| An **Import** button (tooltip `importTransportTitle`) beside Preview plan | `ui/dialogs.ts:346`, `messages.ts:157-160` |
| `pickTextFile(accept, onText, onError)` — opens the picker, hands back the text | `ui/data-transfer-ui.ts:96` |
| `WINE_TRANSPORT_FILE_KIND`, `parseWineTransportFile` — throws (with the words to show) on text that is not JSON, a wrong `kind` (the panel's Data export is `.json` too), `version` ≠ 1, a shipment without a town name or a whole positive amount | `features/auto-wine.ts:553`, `:570` |
| `enqueueWineTransport(file, fromTown)` — finds each town by name in the town list; a town not there and the source's own row are skipped and named; `roundToWholeShips(wine, getPerShipCapacity())`; nothing to queue → a toast and **the queue untouched**; otherwise `removeByLabel(AUTO_WINE_LABEL)` and a `push` per row (`reserve = getSourceReserve(fromTown)`, the file's order kept) | `features/auto-wine.ts:617` |
| `roundToWholeShips(share, cargo)` taken out to be shared; `distributeWine` calls it (the 21 `wine-distribution` tests still pass) | `features/wine-distribution.ts:81`, `:240` |
| `importWineTransportFile`: read → refuse another account's file → **a file with no shipment: say so, no scan, no Sender ticked** → none ticked: scan, then `pickWineSource`; ticked: `withWineSource("wine.importFrom", …)` (several → the popup). `queueWineTransport` → `refreshQueueView()` → `if (!isAutoStart()) toggleQueueRunner()`. The file is held in `pendingWineTransport` while the popup is open | `app.ts:415-478`, actions `wine.import` / `wine.importFrom` at `:618` |
| Wording: `importNotTransportFile`, `importOtherAccount`, `importNothingToQueue`, `importQueued`, `importUnknownTowns`, `importSourceInFile` | `messages.ts:219-240` |

The imported queue goes through `queue.push`, so it is copied to the
notepad like any change: `TaskQueue.write` calls `onChange`
(`core/task-queue.ts:152-155`), wired to `queueChanged` (`state.ts:98`,
`setQueueChangeListener` in `app.ts`).

**Tests:** `auto-wine.test.ts` — `parseWineTransportFile` (reads, **word
for word**, the file `tools/wine-transport.js` wrote for Saigon from the
real crawl; refuses four kinds of file); `enqueueWineTransport` (the
Saigon file → five shipments `21500, 10500, 1500, 4000, 3000` at 500 per
ship, in the file's order, reserve 500; a share under one ship as it is;
pending Auto Wine shipments replaced, the player's own kept; unknown and
source rows skipped and named; nothing → queue untouched). `app.test.ts`
`describe("Import of a wine transport file")` (line 894): the dialog has
the button; one town ticked → queued, Transport on, no scan; another
account's file → refused, nothing changes; several ticked → the
`wine.importFrom` popup, town 1 picked → shipped from town 1; an empty
file → no scan, no tick; none ticked → one scan, W-Athens ticked. **None
of these has been seen red against a broken version** (a new feature,
nothing older to compare with); the empty-file test was written **after**
its fix.

### 4. Copied into `tools/`, renamed, `.gitignore`

As asked: `sample/dump.js` copied to **`tools/wine-transport.js`** (named
after its two folders, kebab-case like `tools/collect-dom-report.js`);
`sample/dump.js` kept. It differs from the original in the
`Run: node tools/wine-transport.js` line and in Prettier's format (it now
sits in a tracked folder) — both formatted and the Run line ignored, the
code is the same. Every `dump.js` in `src/` (9: comments, the tooltip,
the error toast, test names) now reads `tools/wine-transport.js` (`grep
-rn "dump\.js" src`: 0). `.gitignore` gains `tools/input-wine-transport/`
and `tools/output-wine-transport/` (`git check-ignore -v`: lines 20 and
21; `tools/wine-transport.js` itself is not ignored).

**To use:** put the Crawl Wine files in `tools/input-wine-transport/`
(today's are in `sample/input-wine-transport/`, not moved), run `node
tools/wine-transport.js`, then in each account: Auto Wine Settings →
**Import** → that account's file; keep the Sender ticked at the crawl.

### 5. My own mistakes

- The first new `dump.js` compared file times as strings, mixing
  `2026-11-05-07-00-00` (the name) with an ISO `mtime` — `'-'` sorts
  before `'T'`, so a "(1).js" copy always won. Now epoch ms; every case
  re-run, same figures.
- A new test line was off Prettier's format (`auto-wine.test.ts`), and
  `app.test.ts` after part 3 — both clean at `HEAD`, reformatted.
- An empty transport file (Illidan's) at first still scanned and ticked a
  Sender before saying there was nothing — found on review, fixed in the
  round.
- My first report gave 882 tests "per the docs"; `HEAD` has 888 —
  `8d0293d` added six after the last write-up.

### 6. Not measured

- Everything on the game: the new crawl, Import, the queue running.
- **Whole-ship rounding moves towns off the common target:** at 500 per
  ship M-District7 gets 1500 instead of 1875 and runs dry ~6.6 h early
  (375 ÷ 57); at 620, ~0.3 h. Cargo is a per-browser flag
  (`ika_perShipCapacity`), not per account — whether all six accounts have
  the same cargo research is not known.
- The amounts are fixed at crawl time; a source holding less at import
  makes the shipments wait.
- `tools/wine-transport.js` has run on Node v24.22.1 only; outside the repo
  (no `"type": "module"` above it) it relies on Node detecting ESM — it ran
  that way in the scratchpad on v24, other versions not tried. Names with
  commas are not handled.
- **Two oddities in the crawl files, asked of the user, no answer yet:**
  Illidan's M_Pyrewood at `stock 0, consume 0` (no tavern yet, or not
  measured — if it drinks, it gets nothing); and **stocks identical to the
  unit** between the 09:20 and 09:50 crawls for every town in both (e.g.
  C_Hearthglen 409085), Dark Lord's `maxSupply` unchanged while Arthas's
  rose by 1252 — possibly stale board or cache figures.
- A town with no figure and no saved Wine/h is written at `stock 0`, so the
  tool takes it for dry and gives it a large share.

**What to try on the game** (after a rebuild, reinstalled): Crawl Wine in
each account → every town but the source in each file. Put the files in
`tools/input-wine-transport/`, run the tool, read its tables. In one
account, Import its file → the queue holds those rows, rounded to whole
ships, and Transport is on. Import another account's file → refused.
Import Illidan's (empty) → only a toast.

---

## 34. 05/11, evening: Pirate — timed captures, the captcha, and a queue that waits

Not committed when written; committed since as `7981e7d` (code and tests,
13 files) and `9a03cca` (the two documents), pushed (checked 10/11). The
capture points line and the fixed dialog width (the last two parts) are in
the 05/11 19:37 `dist/` — see there; the rest was first in the 05/11 19:09 `dist/` — the user's
build, not this session's; the userscript at 19:09:01, after the last
source change at 19:06:17 (grepped in `Ikariam Send Resources.user.js` /
`dist/extension/page/send-resources.js`: `btnStartPirate` 1 / 1,
`ikaPirateRun` 2 / 2, `captchaPending` 4 / 5, `data:image;base64,<image>`
1 / 1, `Pirate waits for the security word` 1 / 2); not compared byte for
byte. Not tried on the game. The Vietnamese write-up is
`improvement-plan.md` §2.AJ. 907 → 950 tests, 39 → 40 files; `tsc
--noEmit` and `tsc -p tsconfig.strict.json` = 0; prettier clean on every
file changed.

### Asked for, and measured

**The request:** Pirate in the Send Resources panel; Start presses Capture
on a timer; capture level 1 by default, configurable; two buttons, **Start
Pirate** and **Settings**; the gap between two captures is the level's
duration + 10 s; a captcha turns up at random — for now, catch it: no
capture within 30 s sends a notice (a new checkbox); anything that needs
measuring goes into Crawl.

**Measured from the user's network capture** (`sample/1`: Capture
pressed, server time 11:14:07 UTC; `sample/2`: the fortress view while
idle, 11:10:09 UTC — about four minutes **before** that capture, not its
end; s303-en, town 297057):

- The capture: `POST ?action=PiracyScreen&function=capture&buildingLevel=1&
  view=pirateFortress&cityId=297057&position=17&activeTab=tabBootyQuest&
  backgroundView=city&currentCityId=297057&templateView=pirateFortress&
  actionRequest=…&ajax=1`.
- The answer is the usual array (`updateGlobalData`, `changeView`,
  `updateTemplateData`, `provideFeedback`, `popupData`, …). On success,
  `provideFeedback` type 10 "Your order has been carried out.", and
  `updateTemplateData.load_js.params` — **a JSON string** — holds
  `hasOngoingMission: true`, `ongoingMissionType: "capture"`,
  `ongoingMissionTimeRemaining: 150`, `ongoingMissionLevel: 1`,
  `buildingLevel` (the fortress's level), `capturePoints`, and
  `pirateCaptureLevels`: nine rows, `buildingLevel` 1/3/5/…/17, `duration`
  150/450/900/1800/3600/7200/14400/28800/57600 s.
- The idle view (`sample/2`): `hasOngoingMission: false`, the Capture
  button with its link.
- Both saved answers hold raw newlines inside JSON strings (copied out of
  DevTools); `JSON.parse` takes them only once flattened. The tool does not
  parse leniently because of it.

**The captcha — from HTML the user pasted (the dialog on screen):** the
capture box swaps its table for `<form onsubmit="ajaxHandlerCallFromForm(
this)…">` holding `<input type="hidden" name="captchaNeeded" value="1">`,
`action=PiracyScreen`, `function=capture`, `cityId`, `position`,
`buildingLevel`, the picture `#js_captchaImage` (a PNG `data:` URI, about
10 KB) and the field `#captcha`.

### Chosen by the user

- Send the capture: **the tool sends the request** (no dialog opened, no
  real button pressed).
- **One town**, picked in Settings.
- After 30 s of failures: **stop Pirate**; Start Pirate **ticks** the
  Pirate notice by itself.
- Measuring: **Crawl Pirate, and keep the failed answers**.
- Two new files, `features/pirate.ts` and `pirate.test.ts`: **agreed**.
- A captcha: **notice at once and stop** (no 30 s); **open the Pirate
  Fortress** ready; once the word is typed, **press Start Pirate again**.
- While a captcha waits: **pause the queue until Start is pressed again**
  (taken as Start Pirate).

### How it behaves

- **Success** is an answer with a mission under way
  (`hasOngoingMission: true`), whoever started it and whatever its kind —
  a capture by hand, a raid, or the tool's own request answered after a
  reload. The next waits `ongoingMissionTimeRemaining` + 10 s
  (`PIRATE_MARGIN_MS`); right after a capture the time left is the
  duration.
- **A captcha** (`answerAsksForCaptcha`: a string in the answer holds
  `input[name="captchaNeeded"][value="1"]`): the notice at once ("Pirate
  needs a captcha in <town>"), a toast, Pirate stops with `captchaPending`
  set, and the fortress is opened with
  `ajaxHandlerCall('?view=pirateFortress&activeTab=tabBootyQuest&cityId=…&position=…')`
  once the runner is idle and no switch is landing (polled every 2 s, given
  up after 60 s). **Nothing reads or answers the word.**
- **Any other failure** (no mission, a failed request): tried again every
  10 s; 30 s after the first, the notice, a toast, and Pirate stops.
- **The notice:** a new kind, `pirateCaptureFailed`; its key carries the
  failure streak's start (or the captcha's time), so each stop is its own
  notice — `notify` never repeats a key within 7 days; `happenedAt` is the
  time of the stop.
- **The queue waits for the captcha:** `captchaPending` in the account
  store, kept across reloads. Meanwhile `mayRunQueue` is false (one log
  line, "Pirate waits for the security word - the queue holds until Start
  Pirate") and `setReloadGuard` holds the keep-alive — otherwise the next
  task (the shipment form, a click on a building, a town switch) or the
  two-minute reload would replace the form. Start Pirate clears it; a
  plain stop or the 30 s give-up never sets it.
- **The token race:** a capture is an action, so it moves `actionRequest`;
  the Upgrade link (`auto-build.ts:375-380`) and the shipment form carry
  the token of the moment they were opened. So a capture waits (5 s, not
  a failure) while `isTownSwitchInFlight()` or the runner `isBusy`, and
  the runner starts no task while `isPirateCaptureInFlight()`.
- **Several tabs:** `TabLock` `ika-pirate:<account>` — one tab captures.
- **The schedule** lives in `ikaPirateRun` (`running`, `nextAt`,
  `failingSince`, `captchaPending`); a page load re-arms it from `nextAt`
  (`resumePirate()`).

### Changes

| Change | Where |
| ------ | ----- |
| `readFortressView` (reads `load_js.params`), `openCaptureLevels` (levels up to the fortress's) | `features/pirate.ts:161`, `:205` |
| `storedFortressTowns` — towns with `pirateFortress` in the board's saved data (`***<account>***cities`, `_buildings[]._name/_position/_level`); `pirateSettingsOrDefault` (the first such town, level 1); slot 17 by default (measured) | `:224`, `:278` |
| `fetchFortressView`, `sendCapture` (the Capture button's request), `answerAsksForCaptcha` | `:303`, `:444`, `:332` |
| The failure trace `ikaPirateCaptureTrace`, the last 3, each part ≤ 2,000 characters: the reason, the entry names, `provideFeedback`, `popupData`, the capture box's HTML; tokens out (the answer's, the page's, the tool's — `knownTokens`; a token in `<input name="actionRequest" value>` has no pattern to find it by unless named) and `data:` pictures out | `:367`, `:380`, `:405` |
| The schedule: `tick`, `startPirate`, `stopPirate({ captchaPending })`, `resumePirate`, `isPirateCaptchaPending`, `setPirateHoldCheck`, `isPirateCaptureInFlight`, `openFortressWhenIdle` | `:560`, `:687`, `:700`, `:711`, `:505`, `:521`, `:526`, `:661` |
| `isTownSwitchInFlight()` — a switch sent within 30 s, and the page not there yet | `navigation.ts:198` |
| `mayRunQueue` with `captchaHoldsQueue`; `setReloadGuard(() => !runner.isBusy && !isPirateCaptchaPending())`; `setPirateHoldCheck(() => runner.isBusy)`; `resumePirate()` at start | `app.ts:230`, `:248`, `:1048`, `:1051`, `:1092` |
| `togglePirate` (ticks the notice; a refused permission is said and Pirate starts anyway), `crawlPirate` (file `ikariam-pirate-<account>-<UTC>.json`: town, level, the fortress view, `failedCaptures`), actions `pirate.toggle` / `pirate.settings` / `pirate.save`, the `pirate` crawl | `app.ts:536`, `:562`, `:901`, `:612` |
| Settings dialog: a town dropdown (fortress towns marked), a level dropdown read from that town's fortress view (read again on a town change), Save | `ui/dialogs.ts:375`, `:411`, `:457` |
| The **Pirate** group in the panel (`btnStartPirate`, Settings), a third notice checkbox, `refreshPirateButton`, `refreshNotificationSwitch` | `ui/panel.ts:135`, `:178`, `:185`, `:191` |
| `PIRATE` (wording), `PANEL.groups.pirate`, `NOTIFICATIONS.pirateFailedSwitch`, `CRAWL_DIALOG.kinds.pirate` | `messages.ts:253`, `:63`, `:102` |
| `NotificationKind` gains `pirateCaptureFailed` | `core/notifications.ts:25` |
| Bug Report: `gameData.pirateCaptures` | `diagnostics.ts:186` |
| Key groups: `ikaPirateSettings` config, `ikaPirateRun` runtime, `ikaPirateCaptureTrace` diagnostics | `core/data-transfer.ts:102-104` |

### Tests

907 → 950 (+43), 39 → 40 files: `pirate.test.ts` new, 31 tests (four of
them one `it.each`); `navigation.test.ts` 43 → 47 (`isTownSwitchInFlight`:
pending and not landed; landed; 30 s on; none sent); `app.test.ts` +8
(Start Pirate ticks the notice, relabels, stops; a refused permission
still starts; no town; Settings reads the levels and saves; a town without
a fortress; the runner waits on a capture out; a captcha holds the queue
and the keep-alive until Start Pirate; Crawl Pirate saves the file). Four
existing tests that list the groups, the notice checkboxes and the crawls
were updated (`panel.test.ts`, `app.test.ts`).

`pirate.test.ts` covers: reading the view (a mission, none, not the
fortress, the level filter); towns from the board's data, the default,
slot 17; `sendCapture` (the exact parameters; any mission is success; a
failure kept with no token; a failed request; the last 3, cut short); the
schedule (at once, then exactly at +150 s +10 s and not 1 ms sooner;
failures every 10 s, at 30 s one notice, a toast, a stop, nothing more
sent; a success within 30 s does not stop; one key per stall; carries on
after a reload from `nextAt`; waits for a switch; waits for a busy
runner; the in-flight flag, even when the request throws; stopped
mid-request sets no timer; no town, no start); the captcha (seen, not
seen by mistake; the trace without picture or token; the notice at once,
a stop, one request, the fortress opened at the right URL; opened only
once the runner is idle; given up after a minute busy; the queue held
across a reload until Start Pirate; other stops do not hold it; one key
per captcha).

The fixtures are built with only the fields the tool reads, a fake token
and a fake picture; **nothing** was copied from `sample/1` or `sample/2`
(a live token, other players' names).

**Seen red, 32/32, re-run against the final code** (`break_pirate.py` in
the scratchpad: change one place, run the matching test file, copy the
original back; 30 in one pass, and 2 whose patch strings had gone stale —
the queue-hold step changed those lines — fixed and run on their own;
`md5sum -c` after: OK for all 4 files): success on params alone; no +10 s; giving up at 40
s; a fixed notice key; the failure streak not reset on success; a reload
ignoring `nextAt`; no wait for a switch; no wait for the runner; tokens not
named; 4 traces kept; no level filter; a stop mid-request still
rescheduling; Start not ticking the notice; the wrong `function`; Save
always keeping level 1; the capture never marked in flight; the flag left
set after a throw; the runner ignoring a capture in flight;
`isTownSwitchInFlight` true after landing / at 30 s; the captcha not
seen; seen for any `captchaNeeded`; the picture kept; a captcha not
stopping; a captcha opening nothing; opening while the runner is busy;
waiting for ever; a fixed captcha key; a captcha not holding the queue;
the runner ignoring it; the keep-alive ignoring it; Start Pirate not
clearing it.

### My own mistakes

- The first version let a token through a trace, in
  `<input name="actionRequest" value="…">` — a test went red; fixed with
  `knownTokens`.
- The first comments carried `§2.AF`, `8d0293d`, `sample/1` (rule 11) —
  rewritten.
- A first `tsc=0` was `head`'s exit code, not `tsc`'s — run again on its
  own.
- An assertion on `happenedAt` first held for anything (`typeof … ===
  "number"`) — now compared with the time of the stop.
- The first version held the capture for town switches only, not for a
  runner in a task — the advisor pointed at it; confirmed at
  `auto-build.ts:375-380`; held both ways.
- The break script missed four patches (lines changed by Prettier or by
  later code) and once failed on an escape — the script was fixed and
  those re-run; all four red.
- Writing this up, I first gave 35 tests for `pirate.test.ts` and 46
  breaks; measured, they are 31 and 32 — corrected.

### Still open, not measured

- Everything on the game.
- The tool sends the capture as **GET**; the game sent **POST**. If the
  server refuses GET, every capture is an ordinary failure, a captcha is
  never seen, and Pirate stops after 30 s with the general notice — the
  trace will tell.
- Whether the answer to **the tool's own capture request** carries the
  captcha form (the pasted HTML is the dialog on screen).
- A capture while the page is in **another town** than the fortress's
  (`currentCityId` is the fortress's town); opening the fortress with
  `ajaxHandlerCall` from another town: the fortress, a town switch, or
  something else.
- A capture queued behind a notepad save can carry the old token
  (`requireToken()` reads it before `waitForRequestSlot()` in
  `core/ikariam/http.ts`) → refused, looking like a failure; the retry
  10 s later usually clears it. Not changed.
- A hidden tab: Chrome can stretch chained timers to about once a minute —
  a 160 s cycle runs ~3 min, and the 30 s give-up gets 2 tries, not 4.
- The panel does not show "the queue waits for a captcha" — only the
  toast, the notice and the log. To give Pirate up after a captcha, press
  Start then Stop Pirate, and the queue runs again. **Wrong — corrected
  11/11 (§36):** with the captcha still unsolved, Start sends a capture at
  once, gets the form back and sets the hold again; Stop only wins inside
  the ~0.5 s the request is out. Since §36 a manual start of the queue lifts
  the hold, and the panel shows "Queue held…".

**What to try on the game** (reinstalled from the 19:09 `dist/`): Pirate →
Settings: pick the town, look at the levels (only those the fortress
allows), Save. Start Pirate: a capture starts at once, the log names the
next; after the duration + 10 s, the next one. On a captcha: a notice,
Pirate stops, the fortress opens with the form, the Transport/Build queue
stands; type the word, press Capture, then Start Pirate — the queue runs
again. If Pirate stops for another failure: Crawl → Pirate (or Bug Report)
and put the file in `sample/` — `failedCaptures` shows what the game
answered.

### Later that evening: capture points in the panel

**Asked for:** "show capturePoints in the Send Resources dialog before
Capture is pressed", then, mid-turn: **"I mean the capturePoints in
pirateHeader"** — the figure in the fortress view's `<div
class="pirateHeader"><ul class="resources"><li class="capturePoints">…
<span class="value">1,035</span>`.

**Measured:** `pirateHeader` is in the `changeView` HTML of both captured
answers, `<span class="value">345</span>`, matching `capturePoints: "345"`
in the params. The capture's answer (`sample/1`) and the idle view four
minutes before (`sample/2`) both read 345 — points come in when a run
**ends**, not when it starts. So the header in a capture's answer is **the
points just before that press**; no extra request is needed. The captcha
view the user pasted has the header too (1,035).

**My own mistake:** the first version read the params; the user said
`pirateHeader`, so the source changed. On the figures measured, both give
the same value.

| Change | Where |
| ------ | ----- |
| `readHeaderCapturePoints` — `.pirateHeader li.capturePoints .value` in the `changeView` HTML, read with `parseGameNumber` ("1,035" → 1035); no header → null. `FortressView.capturePoints` comes from it | `features/pirate.ts:210` |
| `PIRATE_CAPTURE_POINTS_KEY` (`ikaPirateCapturePoints`: `points`, `at`), `lastCapturePoints`, `recordCapturePoints` — kept on every fortress view read: each capture (failed and captcha ones too), Settings, Crawl; a failed request keeps the old figure; Pirate's listener is told | `:340`, `:348`, `:362` |
| The line `#ikaPirateCapturePoints` under the two Pirate buttons: "Capture Points: 1,035 (at 19:20)" (`formatInteger`, the machine's hour:minute), "Capture Points: —" before any; `refreshPirateCapturePoints` | `ui/panel.ts:187`, `:189`, `:201` |
| Pirate's listener redraws the button and the points line | `app.ts:1094` |
| Wording `PIRATE.capturePoints`, `capturePointsUnknown`, `capturePointsTitle` | `messages.ts:256-259` |
| `ikaPirateCapturePoints` in the measurements group | `core/data-transfer.ts:104` |

**Tests** 950 → 958 → 959 (with the width change below): `pirate.test.ts`
31 → 35 (the header, even when the params differ; no header → null; kept
from a capture's answer and kept when the request fails; kept from
`fetchFortressView`; read in the captcha view), `panel.test.ts` 36 → 40
("—"; the figure with its separator and time; redrawn; the measurements
group), `app.test.ts` +1 (the listener redraws the line). `fortressAnswer`
gains a `pirateHeader` (its `headerPoints` argument), `captchaAnswer` one
at 1,035. **Seen red 5/5** (points never kept, the `pirateCrew` cell read
instead, `Number` instead of `parseGameNumber`, no `formatInteger`, the
listener not redrawing the line; `md5sum -c`: OK).

**Not measured:** whether the answer to **the tool's own** capture request
carries `pirateHeader` (both measured answers were the game's own
requests); how the line looks in the real panel.

### Later still: a fixed width for the Settings dialog

**Reported:** the help line "Start Pirate sends the crew on this capture
run, and…" is too long and stretches the dialog. First asked for a **fixed
height** (done: the text in a 56px box that scrolls), then **"my mistake,
set a fixed width"**, with the real popup's HTML (`#ikaMationTransporterDialog
.popupMessage`, the help text on one long line).

**Change:** the 56px height is gone; the dialog's whole content sits in
`<div id="ikaPirateDialogBody" style="width:400px">`
(`PIRATE_DIALOG_WIDTH_PX`, `ui/dialogs.ts:370`, `:376`) — the game's popup
grows to its content, and at a fixed width the text wraps. The Settings
test checks `width: 400px`, the text inside the box, and no `height`;
without the width it goes red (`1 failed`), restored → `cmp` matched.

**Not measured:** how 400px looks in the real popup (happy-dom has no
layout).

**What to try on the game** (reinstalled from the 19:37 `dist/`): the
Pirate group shows "Capture Points: —" until the first capture, Settings
or Crawl, then the figure from the fortress's header with the time it was
read; it changes after each capture once a run has ended. Pirate Settings
is 400px wide and the help text wraps.

---

## 35. 10/11: the summary and the README brought up to date

Documents only: no code changed, nothing built, nothing tried on the game.
Not committed when written; committed since as `cda5ff0` (README and
summary) and `32300fb` (docs), pushed (checked 11/11). The Vietnamese write-up is `improvement-plan.md`
§2.AK. Measured before writing: `tsc --noEmit` and `tsc -p
tsconfig.strict.json` both 0; `npx vitest run` 40 files, 959 tests, 9.6 s;
`git rev-list --count origin/refactor..HEAD` = 0 at `9a03cca`.

**Asked for:** "read the whole project again carefully, then update the
project summary", then "update readme".

### How

Nothing from memory. The tracked files (`git ls-files`), line counts per
area, the header comment of every module in `core/`, `send-resources/`,
`empire-overview/` and `tools/`, the whole README (809 lines), the plan's
status tables (§3–§6), this file's §0 and §2, and the full `git log` were
read first; every statement in the two files has a command behind it in the
session.

**Figures used:** 27,104 lines of TypeScript outside tests (core 4,131 ·
send-resources 9,978 · empire-overview 12,803 · extension 148), 16,740 test
lines, 40 test files; 78 commits, 69 since the port; versions 21.0.0 / 2.1.0
/ 2.1.0; `GM_addStyle` 20 sites and `$.now` 43 in `empire-overview`;
`GM_openInTab` / `GM_xmlhttpRequest` / `GM_registerMenuCommand` **no caller
left** (gone with `CheckForUpdates`, §19); the runner has **five** outcomes
(`task-queue.ts:117`, `defer`); `DEFAULT_MAX_ERRORS = 5` (`task-queue.ts:352`);
Bug Report saves a file (`app.ts`, `downloadJson`) and the console helpers
`ikaBugs()` / `ikaBugReport()` / `ikaClearBugs()` still exist
(`send-resources/diagnostics.ts:240-256`); `adjustDestinationIndex` and
`.cities.clearfix` survive only in comments; `legacy/` **was never tracked**
(`git log --diff-filter=AD -- legacy`: nothing; the two originals sat at the
repository root until `888dc29`); the README's bug tables hold **40** rows
(the old summary said 45); `docs/wiki/` is 62 tracked files with an `s303/`
subfolder; Prettier: both `.md` files clean at `HEAD`, five `.ts` files off
as before (three tests and the two Vite configs).

### `project-summary.md` (+264/−179, 347 lines)

Rewritten as an overview of the tree at `9a03cca`: the structure as it is;
the port's ten changes (renumbered — the old file had two "9"s with "8"
after them); a new section for everything after the port (the AJAX layer to
Pirate); Verification in four grades — *measured*, *run per the bug
reports*, *unit-tested*, *never seen on the game*; the post-port bugs;
Status; Remaining work rewritten (the post-04/10 rounds on the game, the
extension, the town switch that does not land, P/L/R/U/V, a write-up for
`8d0293d`, README drift, strict mode over `empire-overview`).

**Old claims corrected:** `legacy/` "exists, delete later" → never existed;
45 → 40 bugs; 698/38 → 959/40; "Send Resources not run on the game" → it
was (04/10 "roughly ok", 02/11 Auto Wine nine towns / four shipments, 29/10
Auto Build on a second computer); "based on the drafts in `sample/`" → kept
outside the repository.

### `README.md` (+232/−94 after Prettier, 941 lines) — 19 places

| Where | Now |
| ----- | --- |
| Role table, Getting started | pirate captures, the queue shared between computers; a paragraph pointing at `docs/` and the summary |
| `Layout` tree | the real files: `http`, `notifications`, `messages`, `bug-report`, `data-transfer`, `ui/window`, `queue-note`, `diagnostics`, `pirate`, `sync-towns`, `transport-buttons`, `wine-warning`, `building-help-crawler`, `queue-view`, `data-transfer-ui`, `ajax-trace`, `jquery-compat` added; sizes `constants` 3.0k / `render` 4.1k / `game-api` 1.8k; `tools/` and `docs/`; the mis-indented `model.ts` line fixed |
| Empire Overview's context | `GM_addStyle` 20 sites; `GM_openInTab` / `GM_xmlhttpRequest` dropped; the real `@grant` list |
| Task queue | the snippet as `app.ts:1011` has it (`canRun`, `allowsType`); the **five** outcomes; `retry` blocks its own type only (§2.J); dropped after five throws; `TabLock`; a paragraph on the notepad (§29) |
| Auto Wine | the `sample/wine-distribution*.js` citation gone; board → cache → typed; the refinements (press, whole ships, transit, driest first, self-picked source, self-supplied towns out), Import; the board-dependency note rewritten |
| IkaEasy | the `sample/IkaEasy-V3…` path gone; the AJAX layer and its 328–974 ms vs 2,367 ms |
| `setInputValue` | `input`, `change`, then `.blur()` (the old text's "dispatches blur" was the double-handler bug) |
| "Deliberately not adopted" | not replacing `ajax.Responder` because the game keeps one (measured 25/09); the board listens on `ajaxSuccess` (`main.ts:116`) |
| Packaging | `gm-shim` is `GM_addStyle` + `unsafeWindow` only; the page's jQuery 4.0.0 / UI 1.14.2; **the extension has never run on the game** (§21) |
| `$.now` | 45 → 43 |
| Key groups table | as `data-transfer.ts` has them (`***account***` keys → config); the test that catches a missing key |
| Bug Report | a JSON file with 200 log lines and `gameData`, tokens redacted; console helpers kept |
| The port-form capture | "superseded 03/10": `#js_transportPanel`, `?view=transport&destinationCityId=`, `selectvalue` |
| "Still unverified" | the dropdown click does **not** switch town (25/09); open: `.upgrade_desc`, everything after 04/10, the extension, the switch that does not land |
| Notes for future edits | `legacy/` → git history before `888dc29`; read §2 here before touching the game layer; where a new key / string / crawl goes |

Left alone: the two historical bug tables (40 rows), "The bug that took four
rounds", the smoke test, Type strictness (786/149 are history), the three
repeated `---` separators.

### My own mistakes

- The summary first said "three" Prettier exceptions — five when measured
  (the two Vite configs too) — and described `docs/wiki/` without `s303/`.
- The README first cited "§2.C" for the Wine Press measurement; it lives in
  §2's "Số đo về rượu", not §2.C — reworded.
- One reply to the user in English; the user asked for Vietnamese.
- (From 05/11, same kind, recorded here too: the first counts of
  `pirate.test.ts` and of the deliberate breaks in §34 were 35 / 46; measured
  31 / 32, corrected in §34.)

### Not measured

- Nothing on the game; every "run on the game" claim in the two files comes
  from the bug reports recorded in this document.
- `npm run dev:*` with HMR (README lines 45–47): not run, left as it was.
- jQuery UI 1.14.2 is taken from the README's own earlier capture, not
  re-measured.
- The 05/11 19:37 `dist/` is matched by timestamps and marker greps, not
  compared byte for byte with a fresh build.

---

## 36. 11/11: a start of the queue lifts Pirate's captcha hold; the fortress opens from another town

Not committed when written; committed since as `58c3da4` (code) and
`b4e420d` (docs), pushed (checked 21/11). In the 11/11 10:18 `dist/` — the user's build,
not this session's; the userscript at 10:18:09, after the last source
change at 10:14:46 (grepped in `Ikariam Send Resources.user.js` /
`dist/extension/page/send-resources.js`: `ika_pirateOpenFortress` 1 / 1,
`Queue held` 1 / 1, `starting it lifted the hold` 1 / 1); not compared byte
for byte. Not tried on the game. The Vietnamese write-up is
`improvement-plan.md` §2.AL. 959 → 969 → 977 tests, 40 files; `tsc
--noEmit` and `tsc -p tsconfig.strict.json` both 0; prettier clean on
every file changed.

### 1. The bug report of 11/11: Start Auto Wine, and the queue did not move

**Reported:** "pressed Start Auto Wine, the queue was created, the timer is
on (the button reads 'Stop Timer') and ships are free, but the transport
queue does not run", with
`sample/ikariam-bug-report-Smalldevil-2026-11-11-02-57-00.json`
(userscript Send Resources `21.0.0`, s303-en; 7 bug groups, none about the
queue; 200 log lines, newest first).

**Read from the log:**

- 10/11 15:35:19 `Pirate started: level 1 from S-Sparta`; 15:35:20 `Pirate:
  the game asks for the security word in S-Sparta; stopped` →
  `captchaPending` set. **No** Start Pirate after it.
- 11/11 9:55:32 `Sync finished: 9/9 towns in 9.3s`, `Auto Wine: levelling
  to ~2069.6h, allocating 68480 wine across 4 towns`, `This tab now runs
  the task queue`; 9:55:33 `Pirate waits for the security word - the queue
  holds until Start Pirate`.
- `gameData.pirateCaptures[2]` (10/11 08:35:20 UTC): `reason: "the game
  asks for the security word"`, no `provideFeedback`, and a `captureBox`
  holding the `captchaNeeded` form.

**Why:** §34's rule ("the queue waits for the captcha until Start Pirate")
did exactly what it says. Auto Wine's Start with Transport already on does
**not** call `toggleQueueRunner()` (only `if (!isAutoStart())`), so nothing
lifted the hold. The real defect: the hold was visible only in the log,
under a button reading "Stop Timer".

**Given to the user to unblock now** (the installed build): type the word
in the fortress and press Start Pirate (Stop afterwards if Pirate is not
wanted); or `localStorage.setItem("SmalldevilikaPirateRun",
JSON.stringify({running:false,nextAt:0,failingSince:null}))` in the console
and reload — the key is the account name + `ikaPirateRun`
(`core/storage.ts:27`). **My own mistake:** §34's "Start then Stop Pirate"
is wrong while the captcha is unsolved — `startPirate` sends at once
(`nextAt: Date.now()`), gets the form back, and `stopPirate({
captchaPending: true })` sets the hold again.

**Chosen by the user** (asked first): **a start of the queue lifts the
hold** — any of them; Start Pirate still does too.

| Change | Where |
| ------ | ----- |
| `clearPirateCaptchaHold()` — lifts the hold, Pirate stays stopped, the listener is told; returns whether there was one | `features/pirate.ts:578` |
| `releaseCaptchaHoldOnStart()` — lifts it, a log line, toast `PIRATE.holdReleased` | `app.ts:396` |
| Called from: `toggleQueueRunner` when switching on (`app.ts:406`); Auto Wine's Start **even with Transport already on** (`:447`); Import (`:547`); Build's Start (`:820`); Build's Start Timer when switching on (`:826`) — *29/11, §43: only when there is something to build; a refused start keeps the hold*. A Stop does not lift it | `app.ts` |
| A line `#ikaPirateHold`, "Queue held: Pirate waits for the security word. Start Pirate, or start the queue, to go on.", under the Pirate buttons, shown only while the hold is on; `refreshPirateHold` | `ui/panel.ts:144`, `:216`, `:219`; listener `app.ts:1116` |
| Wording: `holdLine`, `holdReleased`; `captchaNoticeBody` / `captchaToast` / the log line now "…until Pirate or the queue is started" | `messages.ts:290-305`, `app.ts:252` |

**Tests** 959 → 969 (+10): `pirate.test.ts` +1 (lifts it, Pirate stays
stopped, false with nothing to lift); `app.test.ts` +6 — a **REGRESSION**
for Auto Wine's Start with Transport already on (the "Queue held" line
goes, a toast), Transport's Start Timer (the runner runs: the empty queue
drains and reloads), Build's Start Timer, a Stop that keeps the hold,
Import with Transport already on, Build's Start; `panel.test.ts` +3
(hidden with no hold; shown while held, hidden once lifted; shown when a
captcha comes with the panel open). **Seen red 11/11 + 2/2**: each release
point removed (Auto Wine, Transport, Build timer, Import, Build start), a
Stop lifting it too, the app not redrawing the line, no toast,
`clearPirateCaptchaHold` a no-op, the line always hidden — and **`app.ts`
at `HEAD` turns the REGRESSION test red**. "Line always hidden" first
stayed green: only hidden-after-shown was tested; the shown-after-hidden
case was added and goes red.

### 2. Opening the Pirate Fortress from another town

**Reported:** "when the captcha has to be typed the Pirate Fortress is
opened, but the town switch is missing, so if the current town has no
Pirate Fortress it does not open — switch town first, then open it".

**Constraint, measured:** a town switch **always reloads the page** (02/10,
`gotoTown`), so switching and opening cannot happen on one page. The board
solved the same thing (`ika_pendingBoardView`, `24061f0`, working on the
game): the view is kept in `sessionStorage` and opened **as soon as the new
page starts** with `loadUrl(…, townAlreadySwitched)` → `gotoAjaxURL`
(`empire-overview/game-api.ts:164-210`, `:318-323`), with no wait on any
game event. Pirate opens at the same moment.

| Change | Where |
| ------ | ----- |
| `openFortressWhenIdle(settings, waited, maySwitchTown)`: once idle — in the town → open; another town and allowed → `switchTownToOpenFortress`; another town after a switch → dropped, logged, **no second switch** (no reload loop) | `features/pirate.ts:743` |
| `PENDING_FORTRESS_KEY = "ika_pirateOpenFortress"` (`sessionStorage`, this tab only: `cityId`, `position`, `at`), `PENDING_FORTRESS_MAX_AGE_MS = 60_000` | `:789`, `:791` |
| `isInTown(cityId)`: `modelCurrentCityId()` (`relatedCityData.selectedCity`), else the breadcrumb against the town list | `:822` |
| `openFortressNow` — `ajaxHandlerCall('?view=pirateFortress&activeTab=tabBootyQuest&cityId=…&position=…')` | `:830` |
| `switchTownToOpenFortress`: the town's dropdown index, the open kept, `gotoTown(townNumber)`; landed without a reload → open here; failed → forgotten, logged | `:851` |
| `openPendingFortress()` at start: older than 60 s → dropped; in the town → opened, forgotten; another town → dropped, logged | `:896`, called at `app.ts:1120` |

**What the user sees:** a desktop notice → the page reloads into the
fortress's town → the fortress opens with the form. The toast is lost in
the reload; the notice and the "Queue held" line stay (the hold is in the
account store).

**Tests** 969 → 977 (+8): `pirate.test.ts` +7 in `describe("opening the
fortress from another town")` — a **REGRESSION**: from another town,
`gotoTown(0)` and the open kept, nothing opened; the next page in the
town → opened and forgotten; a switch landing without a reload → opened; the
next page still in the wrong town → no second switch, forgotten; an open
older than a minute → dropped; a failed switch → forgotten, nothing thrown;
nothing kept → nothing done. `app.test.ts` +1: `start()` opens a kept
fortress. The two old captcha tests now stand in the fortress's town
(`standIn("297057")`) — they had assumed it silently. **Seen red 8/8**:
opening from any town (the reported bug), switching again after a missed
landing, nothing kept, not forgotten once opened, no age limit, a failed
switch keeping it, the wrong town read, the app not calling
`openPendingFortress`. **My own mistakes:** "nothing kept" first reported
green because the break patch was a syntax error (the test file did not
load, no test ran); redone with a valid patch → red. The app-level test
first left `window.ikariam` behind for later tests — now removed in
`finally`.

### 3. New measurements in this report (not acted on)

- **A capture sent as GET is accepted**: many `capture under way` lines on
  06/11 — answers §34's GET vs POST question.
- **The answer to the tool's own capture carries the captcha form**
  (10/11 08:35 UTC) — open in §34, now measured.
- **Pirate stopped twice on 06/11 with no captcha**: four `Failed to fetch`
  in a row, 11 s apart, at 13:48–13:49 and again at 13:52 — a stop notice
  each time. A separate Pirate issue, not fixed.
- One `TXT_ERROR_CITY_BUILDING_LEVEL_TOO_SMALL` at 06/11 13:26:20; the
  capture 11 s later went through.
- `gameData.townSwitches` holds 5 records, and the log has several switch
  answers **without a reload** on 09/11 and 10/11 — the data §32 waits on.
  Not analysed.
- Other errors in the report, not analysed: `maxSci` null in
  `getResearchTip` (×4), `parseCulturalPossessions` `reading '0'` (×3),
  paired "Script error." lines (cross-origin, as §16).

### 4. Not measured

- Everything on the game: the hold lifted by a start, the "Queue held"
  line, the switch-then-open.
- A switch answered **without a reload** that does not land (the §32 kind)
  → the fortress does not open; the log says why.
- Whether the game's CSS overrides `hidden` on the "Queue held" line (the
  tool's own CSS: no rule does).
- `README.md` and `project-summary.md` are not updated for this.

**What to try on the game** (reinstalled from the 11/11 10:18 `dist/`):
press Start Auto Wine — the old hold lifts with a toast and the queue runs.
On the next captcha while in a town other than S-Sparta: the page reloads
into S-Sparta and the fortress opens with the form; the panel reads "Queue
held…"; type the word, press Capture, then Start Pirate or start the queue.

## 37. 21/11: Auto Build Settings per town; planned levels; a checked queue; no notepad write under an open building

Committed and pushed: `d9e42ac` (part 1, 16:19) and `44eb873` (parts 2–5,
17:33); checked 21/11 with `git fetch`, then `git rev-parse HEAD
origin/refactor` = `44eb873`. This write-up was uncommitted when written.
**Not in `dist/`** — `dist/` is still the 11/11 10:18 build (grep
`autoBuildTown` in `Ikariam Send Resources.user.js` /
`dist/extension/page/send-resources.js`: 0 / 0). `dist/` was not rebuilt
here: it is gitignored and the only copy of the 11/11 build, and the user
was not asked. Only the Send Resources bundle was built into the scratchpad
(`npx vite build --config build/vite.send-resources.ts --outDir
<scratchpad>`) as a compile check and for greps. **Not tried on the game.**
The Vietnamese write-up is `improvement-plan.md` §2.AM. 977 → 989 → 995 →
1026 → 1037 → 1041 → 1044 tests, 40 files; `npm run typecheck` (both
configs) exit 0; prettier clean on every `src` file changed (the existing
ones were clean at `HEAD`).

### 1. A town dropdown in the dialog (`d9e42ac`, 977 → 989)

**Asked:** "in the build queue settings dialog, add a town dropdown (like
the transport queue settings). Picking a town shows its buildings. The
queue table no longer shows every town, only the picked one".

| Change | Where |
| ------ | ----- |
| Dropdown `#autoBuildTown` (towns from `getTownList()`, the open town picked); the table has two columns: the picked town's buildings and its queue | `ui/dialogs.ts:565`, `openAutoBuildDialog` `:719` |
| The open town: read from the page, as before. **Another town: `fetchTown(cityId)`** (the request fast Scan uses), no town switch — a switch reloads the page and closes the dialog | `showBuildTown` `ui/dialogs.ts:653`; `fetchTownSlots` `features/auto-build.ts:938` |
| `positionsFromResponse`: `updateGlobalData.backgroundData.position`, else `updateBackgroundData.position`, **only when its `id` is the town asked for** | `features/auto-build.ts:913` |
| An answer for a town no longer picked is dropped (as `fillPirateLevels` does); a failure shows its reason | `ui/dialogs.ts:653` |
| `+` carries `ika-town`; `addBuildingToQueue(positionId, buildingName, townName)` no longer reads the breadcrumb | `features/auto-build.ts:154`, `app.ts:805` |

**Measured on real captures** (`sample/1`, `sample/2`, read locally,
nothing copied into tests): entry N of `position` is slot N (`buildingId`,
`name`, `level`, `isBusy`, `building`; an empty slot is `{ buildingId:
null, building: "buildingGround …" }`); `backgroundData.id` is the
**number** `297057`, matching the payload's `cityId` — hence `String(id)
=== cityId`.

**Tests** +12 (12 new, plus the ampersand REGRESSION rewritten so the town
comes from the dropdown): all 13 red on the old code; the late-answer guard
removed → 1 red; the `id` check removed → 1 red.

### 2. The planned level in red (995)

**Asked:** "in the building list, show the level the queue will reach, in
red. E.g. press + twice and it reads tavern 15 (17)".

- `plannedLevels(townName)` — the highest saved level **per slot**
  (`positionId`), not per name: a capture has four `Warehouse 20` slots
  (`features/auto-build.ts:132`).
- `<span style="color:red">(17)</span>` is its own element next to the
  label, not in the `+` button's `ika-building`, so `+` on a `(26)` line
  still saves `Warehouse 27`.
- `+` / `−` redraw the list from `listedBuildings` (the slots remembered),
  **without asking the game again** (`ui/dialogs.ts:573`,
  `refreshTownQueueCell` `:757`).

**Tests** +6: 5 red on the old code; "− removes the brackets" could not be
red before (no brackets existed) — the redraw removed → 3 red; matching by
name instead of slot → 2 red.

### 3. Cascading removal, levels already built, towns missing from the dropdown (1026)

**Asked:** "(1) for one building, removing a lower level removes the later
ones too: 11 12 13 14, remove 13, and 11 12 are left. (2) check
automatically: a building upgraded by hand to 15 with 13 14 15 still saved
— count those three as done and remove them … I think the validation
should be separated out. (3) A queue whose town is not in the dropdown does
not run".

**Chosen by the user** (one question, asked first): a new file
`src/send-resources/features/build-queue-validation.ts` (pure functions, no
DOM, no storage); (a) only a **finished** level counts — a slot going up to
15 keeps its saved 15; (b) checked in both places: when Auto Build reaches
the town and when the dialog shows it; (c) any doubt **keeps** the entry;
(d) a town missing from the dropdown keeps its queue and is not run; (e)
with no dropdown on the page at all, nothing is filtered and Build's timer
is not switched off.

| Change | Where |
| ------ | ----- |
| `completedUpgrades(queue, slots)` — entries whose level ≤ the slot's finished level. Kept: slot not read, another building in the slot, no level in the label, a notepad copy (`Position 9 13`, no name to check), the slot's level unreadable. `splitUpgradeLabel("Town Hall 12")` | `features/build-queue-validation.ts:32`, `:52` |
| `splitRunnableTowns(towns, dropdownNames)` — an empty dropdown holds nothing back | `features/build-queue-validation.ts:74` |
| `readTownSlots()` (page) and `slotStatesFromPositions()` (game) give the same `SlotState`; `buildingSlotsOf` builds the dialog's list | `features/auto-build.ts:815`, `:884`, `:823` |
| `removeCompletedUpgrades(townName, slots)` (saves only when something goes, logs it); `pruneCompletedInCurrentTown(townName)` **only when the breadcrumb names that town** | `features/auto-build.ts:258`, `:285` |
| The handler prunes after arriving (`:512`), before the busy check | `features/auto-build.ts:486` |
| The dialog: `listBuildings` prunes before the queue cell is drawn | `ui/dialogs.ts:615` |
| `removeUpgradeAndLater` for the queue column's `−` (same slot, level ≥ the removed one). **A finished upgrade still removes its own level only** (`removeBuildingFromQueue`) | `features/auto-build.ts:211`; `app.ts:811` |
| `enqueueAutoBuild` queues no visit to a town missing from the dropdown (logs the names); `hasConfiguredUpgrades` counts runnable towns only | `features/auto-build.ts:379`, `:343` |

**A notepad bug found on the way, fixed:** a prune → `saveAutoBuild` →
a sync armed for 2 s later; the claim runs before it and **did not cancel
it**. Measured with the notepad harness: three writes, `'Q2nw|@18k;@18l'`,
`'Q2nw|'`, `'Q2nw|@18l'` — the third **put the claimed entry back on the
notepad** after the claim, i.e. a new `actionRequest` while the building
was open (the 29/10 failure, §30) and another computer free to run it
again. Fix: `claim()` calls `cancelPendingChangeSync()` — the claim's own
exchange carries every local change (`queue-note.ts:881`, `:1069`).

**Tests** +31: 23 red on the old code (the validation file was first
written with empty functions, so the tests failed on results, not on a
missing module) + the notepad test red (three writes instead of two).
Deliberate breaks: `<=` → `<` 9 red; counting a level being built 1; no
name check 2; no empty-dropdown guard 6 (**4 of them existing app tests** —
evidence that (e) keeps the old behaviour); no breadcrumb guard 1; a
finished upgrade cascading 2; the handler not pruning 2; enqueue not
filtering 2; the dialog not pruning 2. "Unreadable slot level keeps the
entry" cannot go red with its guard removed (`null` compares as 0 and no
saved level is 0) — the guard is there for clarity.

### 4. Re-picking the visit's entry, holding the sync while the runner is busy, − beside + (1037)

**Chosen by the user:** fix "a queued visit still builds an entry removed
in the dialog" and "a list edit while the runner has a building open still
moves the token"; add "a − next to + for easy up and down".

| Change | Where |
| ------ | ----- |
| Handler: when the visit's entry **is no longer saved** (built, or removed in the dialog), run the town's first remaining entry; none → end the turn, no claim, no click | `features/auto-build.ts:518` |
| `setChangeSyncHold(hold)`; the change-sync timer re-arms while `hold()` is true | `queue-note.ts:1082`, `:1084`, `queueChanged` `:1108` |
| `removeHighestLevel(positionId, townName)`; the `−` button (`build.decrease`) is **disabled when the slot has nothing saved** | `features/auto-build.ts:238`; `app.ts:819`; `ui/dialogs.ts:584` |

**Tests** +11, 11/11 red on the old code. **2 old handler tests went red as
predicted** (a task run with an empty saved list) — the fixture was fixed,
not the rule: a `beforeEach` saving the task's entry for both handler
groups. Without it many other handler tests stay green while **ending
early and testing nothing**. The "red only when the whole file runs"
failure came from there too: a `claimUpgrade.mockResolvedValueOnce({
status: "gone" })` in a test that now ended early was never used and leaked
into the next test (`mockClear` does not drop queued `Once` values). Other
test files pushing upgrade tasks (`app.test.ts`, `send-resources.test.ts`,
`queue-note.test.ts`, `queue-view.test.ts`) check the queue only and do not
run the real handler. Breaks: the old rule 2 red, no hold 1, the app not
wiring it 1, `−` never disabled 1, `−` taking the last listed rather than
the highest 1.

### 5. Holding across tabs; the page-load and Scan syncs wait too (1041 → 1044)

**Chosen by the user:** "fix it" (a dialog edit in another tab still moved
the token), then "do it" (the page-load / Scan sync in another tab).

| Change | Where |
| ------ | ----- |
| A per-account busy mark in storage: `KEY.runnerBusy = "ikaRunnerBusy"` (`{ since }`), `markRunnerBusy`, `isRunnerBusyInAnyTab` (expires after `RUNNER_BUSY_MAX_AGE_MS` = 2 minutes), `clearOwnRunnerBusyMark` (clears only the mark **this tab** set), `runWhileMarkedBusy` | `state.ts:39`, `:195`, `:209`, `:220`, `:233`, `:238` |
| Both handlers wrapped in `runWhileMarkedBusy`; `pagehide` → `clearOwnRunnerBusyMark`; the hold is `runner.isBusy \|\| isRunnerBusyInAnyTab()` (wired at `:1096`, before the page-load sync at `:1134`) | `app.ts:1081`, `:1084`, `:1086`, `:1096` |
| The key in the export table, group `runtime` | `src/core/data-transfer.ts:108` |
| `waitWhileHeld(when)` — looks again every `HOLD_POLL_MS` = 250 ms (the runner is idle up to ~1 s between tasks); before the page-load sync and Scan's. **A claim never waits** (it is the busy task's own write) | `queue-note.ts:1093`, `:1101`, `:1059`, `:1129` |

**Tests** +7 (4 new app tests + 3 new notepad tests; `KEY.runnerBusy`
added to the existing export-table test): red on the old code were 3 of
the 4 new app tests plus the export-table test, then 2 of the 3 notepad
tests; "a mark too old" and "a claim never waits" passed beforehand by
design and are proven by breaks. Nine
breaks, one red each: the runner not marking, the hold ignoring other
tabs, the mark never expiring, no clearing on `pagehide`, clearing another
tab's mark, the export table missing the key, the page-load sync not
waiting, Scan's not waiting, a claim waiting (red by timeout, 5005 ms). One
old test (the change sync hold) had its fixture changed: busy is set
**after** the page-load sync.

### 6. My own mistakes

- The first typecheck was reported `exit=0` — the exit of `tail`; `tsc`
  itself reported three unused imports. Since then `tsc`'s own exit code is
  read.
- A spy on `Storage.prototype.setItem` does not catch happy-dom's
  `localStorage`, so the first red run of "the runner marks itself busy"
  proved nothing; changed to `vi.spyOn(localStorage, "setItem")` and
  re-proven by a break.
- `queueChanged`'s doc comment (`/** Sync a little after … */`) ended up
  above `cancelPendingChangeSync`; fixed a turn later
  (`queue-note.ts:1107`).
- "The highest saved level" was first proposed without seeing that
  removing a lower level makes it overstate the result; the user settled it
  with the cascading removal (part 3).

### 7. Not measured

- **Everything on the game.** In particular: entry N of `position` = slot
  `#positionN` / `js_CityPositionNLink` on the page (tests use hand-written
  data); the game's names against the page's `title` (the `` ` `` in
  `Forester`s House`, the `’` in `Gods’ Shrine` — when they differ, the
  entry is never pruned, the safe direction); `isBusy` / `completed` in a
  town that is building; the popup with one queue column; whether the
  game's CSS greys out the disabled `−` or overrides the red.
- Whether `pagehide` fires on the game's own reload for a town switch. If
  not, the old mark stays up to 2 minutes → the page-load sync waits, and
  **that tab's runner waits with it** (`mayRunQueue`, `app.ts:239`, needs
  `queueNoteAllowsRunning()`).
- The mark is checked **once, before** a sync starts: a sync begun in
  another tab during the runner's idle gap still runs to the end if a task
  starts meanwhile. Narrow (two requests; an upgrade waits ~1.2 s before its
  claim) but open.
- A task longer than 2 minutes loses the protection for the rest of it.
- Coverage gaps: removing `runWhileMarkedBusy` from `sendResource` turns no
  test red; "the same tab's hold is true mid-task" is untested.
- Scan in another tab during a long run: the notepad step only logs, no
  toast — it may look stuck.
- The player's own clicks in another tab move the token too — nothing the
  tool can hold back.
- Still open from part 1 (no answer from the user): the popup title stays
  on the town on screen while the dropdown shows another; a breadcrumb name
  matching no dropdown entry leaves the dropdown on its first town while
  the table shows the open one, and picking that first town fires no
  change.
- A stored visit for a town that has since left the dropdown still returns
  `failed` (bug record + notice) — the user: "ok", kept.
- `README.md` and `project-summary.md` are not updated for §36 or this.

**What to try on the game:** rebuild (`npm run build` — the current `dist/`
has none of this) and reinstall Send Resources. In Auto Build Settings:
pick another town → its buildings; `+` twice → `Tavern 15 (17)` in red;
`−` beside `+` → `(16)`; `−` in the queue column on a middle level → the
later levels go too. Upgrade a building with a saved queue by hand, reopen
the dialog → the levels already reached are gone. Let Auto Build run a lap
through a town already at a saved level → the log reads "already has …
removed from the saved list" and the visit moves to the next entry.

---

## 38. 22–23/11: dialog layout, Clear All, Crawl by id, crawl error files, the popup frame, a review prompt, a review of all of `src` with its fixes, and the 23/11 bug report

**Committed: `1c62a7c` (code and tests, 30 files under `src/`, +2838/−124,
23/11 15:46) and `7105b25` (both documents and the new
`docs/prompts/review-source-workflow.md`, 15:46), pushed by the user;
then `349d8f3` (`+ −` right-aligned) and `4560372` (this write-up), pushed
at the user's request.** In the user's `dist/`
of 23/11 15:40 (userscripts; extension 15:39), built after the last source
change (15:38:07), not in this session — grepped userscript / extension:
`isPageLeaving` 5 / 6, `forgetBuildListBase` 2 / 2, `ikaPirateCaptureOut`
2 / 2, `nameNotepadCopies` 2 / 4, `find the port", false` 1 / 1; Empire
Overview `readGameCount` 7 / 7, `ikariam?.model` 5 / 5; not compared byte
for byte. Not tried on the game, apart from the measurements the user sent
for parts 1, 2 and 9. **1044 → 1116 tests**, 40 files; `npm run typecheck`
(both `tsconfig.json` and `tsconfig.strict.json`) exit 0; prettier clean on
the touched `src` files except `core/ikariam/http.test.ts`, off format at
`HEAD` already (one comment line changed, not reflowed). Plan: §2.AN
(Vietnamese, with the user's words). Every `file:line` below is at
`1c62a7c`.

### 1. One row per building; the 3,521 px column (1044 → 1045 → 1054)

The user: "tại list building, name building, level dự kiến và các button
hãy xếp nằm trên 1 hàng / button - xếp nằm bên phải button +".

| Change | Where |
| ------ | ----- |
| Each building one flex `<span>`: name, planned level (red), `+`, `−` in that order; no `<br/>`; `float:none` | `BUILDING_LINE_STYLE`, `ui/dialogs.ts:642`; `renderBuildingList` `:651` |
| The table's float rule only for a cell's own lines (`td > span`), not the red span inside a line | `ui/styles.ts:108` |
| **After the commit (the user: "tại dialog setting building, button +- hãy set algin right"):** `+` gets `margin-left:auto`, so `+ −` sit at the cell's right edge, the name at the left | `BUILDING_BUTTONS_STYLE` `ui/dialogs.ts:649`, used at `:667` (its own commit after `7105b25`) |

- **My mistake, seen by the user on the game:** the tool's own sheet floats
  `#autoBuildTable span` (left, width 100%) and `#autoBuildTable button`
  (right). With no `<br/>`, the 24 floated lines were counted on one row for
  the column width — the user's run of my console snippet: the list cell
  3,521 px, the queue column at x = 4,162, outside the 1,250 px box. Before
  that I had blamed the game's CSS for `−` left of `+`; it was the tool's
  `button { float: right }` (I had searched `sample/`, not `styles.ts`).
- **Tests:** the one-row test (flex + nowrap + `float:none`, no `<br>`, `+`
  then `−`, the red level; later an assertion that `+` has `margin-left:
  auto` and `−` not — `dialogs.ts` at `7105b25` → `1 failed`) — red on the old code (`expected <br></br>`); a
  sheet test in `panel.test.ts` (`td > span`, no `#autoBuildTable span {`) —
  both red on the code before the float fix (`2 failed`). They pin CSS
  strings, not layout (happy-dom has none).

### 2. Transport Settings: table on the right, as tall as the form; `clear: both`; the Amount block (1045 → 1048 → 1049)

The user asked for the queue table on the right, as tall as the build
dialog, scrolling when long; chose "as tall as the form column". Then
reported "table dropdown và amount block che mất" with the DOM and a
measurement; then asked for the Amount block at twice its size with an
ellipsis, and chose "max width 520 px".

| Change | Where |
| ------ | ----- |
| A flex row `.ika-send-layout`: the form left (`#transporterSendForm`, `flex: none`), the table box right (`overflow-y: auto`) | `SEND_FORM_COLUMN_ID` `ui/dialogs.ts:70`; the sheet `sendAmountsStyles` (`ui/dialogs.ts:176`) |
| The table box's `max-height` = the form's height, measured on every draw; left alone while the form has no height (replaces the 10-row cap) | `matchTableToFormHeight` `ui/dialogs.ts:141` |
| `clear: both` on the flex row | the sheet, `ui/dialogs.ts:182` (its comment at `:169` holds the measurement) |
| The Amount block: `min-width 260px`, `max-width 520px`; the stock column `minmax(0, 1fr)`; the stock text clipped with an ellipsis | `SEND_AMOUNTS_MAX_WIDTH_PX` `:163`; `:210`; `:240` |

- **Measured in the user's DOM:** `max-height: 312px`, form 312 px — the
  height is read after the game has laid the popup out.
- **The overlap, measured by the user:** the frame 480 px at x = 716;
  `.popupContent` 820 px; the flex row at x = 1,196 = 716 + 480, 359 px
  wide; the 392 px form spilling out; the table box 0 px. Something 480 px
  wide floats at the top of the popup (inferred to be the header pieces —
  the content starts at the popup's own y = 290 — **not measured
  directly**); a flex row is a block formatting context and sits beside a
  float, where plain blocks had dropped below it.
- **Tests:** the "ten rows then scroll" test **replaced** by four (the
  table right of the form in one row; 30 rows → a 313 px box for a 312.4 px
  form; one row → still 300 px; no form height → no cap) — old code
  `3 failed | 1 passed` (the last is a guard; removing
  `if (height <= 0) return;` → `1 failed`). A `clear: both` assertion in the
  layout test: dropping `clear` → red. One Amount test: old CSS →
  `1 failed`.

### 3. Clear All (1049 → 1053; by the dropdown at 1073)

The user asked for Clear All in both dialogs, the build one clearing "the
town selected in the dropdown". The first version read the table's town;
after the review the user chose "đúng dropdown".

| Change | Where |
| ------ | ----- |
| Clear All beside Remove Last: every `sendResource` (Auto Wine's too) goes, other task types stay | button `ui/dialogs.ts:280`; action `app.ts:902` (`queue.removeType`) |
| Clear All beside Save: the saved list of the town picked in `#autoBuildTown` | button `ui/dialogs.ts:806`; `pickedBuildTown` `:824`; `clearTownQueue` `features/auto-build.ts:241`; action `app.ts:984` |

- No confirmation; the deletion travels to other computers through the
  notepad (accepted in §37). With the dropdown out of step with the table
  (the town on screen missing from the dropdown) the dropdown's town is
  cleared and nothing on screen changes.
- **Tests:** four (transport clears all, Auto Wine's included, an upgrade
  task stays; build: the open town; a town picked later; nothing with the
  dialog closed) — old code `4 failed`; breaking the closed-dialog guard →
  `1 failed`. After the switch to the dropdown, +1 (the dropdown moved
  without a `change`, the table still W-Athens → M-Corinth is cleared) —
  red against the table-reading version.

### 4. Crawl by id; an error file for every crawl (1054 → 1066 → 1071; the old crawls → 1083)

The user asked for a "by id" crawl with an id input and an HTML / JS
choice, "to debug without pasting console commands"; chose HTML + layout
CSS, JS running code, a JSON file, an id or a selector. Mid-way: "if
anything stops a crawl, export the error in detail". After the review: the
three old crawls too.

| Change | Where |
| ------ | ----- |
| The "By id" kind opens a box of its own, `#ikaElementCrawl` (input, HTML/JS, Crawl, Close) — **not** the shared popup, which would replace the dialog being looked at | `openElementCrawlBox` `ui/dialogs.ts:911`; `element: openElementCrawlBox` `app.ts:665`; `"crawl.element.run"` `app.ts:1118` |
| HTML: an id first, then a selector; `outerHTML`; for up to 300 elements their box, 39 computed layout properties and the matching rules (each once), `unreadableSheets` with their errors | `crawlElement` `send-resources/diagnostics.ts:543`; `ruleMatches` `:460` |
| JS: `AsyncFunction` (one expression, with or without a trailing `;`, or a body with `return`); the result through `toJsonSafe` (cycles, elements, functions, throwing getters, depth and length caps) | `crawlCode` `send-resources/diagnostics.ts:708`; `toJsonSafe` `:603` |
| Every failure saves `ok: false` + `error {stage, name, message, stack, cause}`; one element or sheet that cannot be read gets its error beside it, the rest is still read | `crawlErrorOf` `send-resources/diagnostics.ts:349`; `CrawlStopped` `:337` |
| The old crawls save `ikariam-crawl-<kind>-failed-…json`: Building without its dialog (`find`), Wine's scan refused (`scan`, the scan's own reason) or no source (`source`), Pirate with no town (`settings`) or a failed fortress read (`fetch`, with `cause`); the `crawl.wineFrom` path too | `runCrawlSavingErrors` `app.ts:675`; `saveCrawlFailure` `:686`; `crawlWine` `:489`; `crawlPirate` `:615`; `building-help-crawler.ts:152`; `scanBuildings(…, onRefused)` `features/auto-build.ts:755` |

- **My mistakes:** the first version reported every HTML failure as a bad
  selector; a `::` filter I wrote was dead code (pseudo-elements never
  match; breaking it turned nothing red) — `ruleMatches` now calls
  `matches` directly and tries each part only when refused.
- **Tests:** the first round 12 new + 1 rewritten (the kinds list gains
  `element`) — old code `13 failed`; breaks: no trailing-`;` strip →
  `2 failed`, no `seen.delete` → `1 failed`. Error export: +5 and a few
  rewritten for the new toast — `9 failed` on the code before the user's
  message. Old crawls: +10 (4 Wine, 3 Building, 2 Pirate, 1 scan reason) —
  `11 failed` (the 11th from a `mockImplementationOnce` leaking on the old
  code — a test-isolation bug, fixed with `mockReset`).
- **Note:** console snippets given earlier need their
  `copy(JSON.stringify(…))` wrapper dropped in the JS box (`copy` exists
  only in DevTools). A page CSP could refuse JS mode — then the file
  records a `compile` error (not measured).

### 5. The popup frame sizes to its content (1071 → 1073, with part 3's dropdown test)

The user: "sửa đi". `#${DIALOG_ID} .popupMessage` (with a space) never
matched, the frame itself being the `.popupMessage`; now
`#${DIALOG_ID}.popupMessage` (`ui/styles.ts:91`), with `.popupContent`,
`width: max-content !important`. It applies to **every** tool dialog. The
sheet test is red on the old file. Not measured on the game.

### 6. A review prompt for this project

The user: read `sample/prompts/review-source-workflow.md` and make the
matching prompt for this project in `docs/prompts`; then "double check".

- `docs/prompts/review-source-workflow.md` (301 lines, Vietnamese), from
  the user's sample in `sample/prompts/` (gitignored): the
  SAMS sample's frame (five principles → MAP → EXPAND → ten passes → PROVE →
  REFUTE → REPORT, three appendices) with everything SAMS-specific removed;
  the passes ordered by this project's own bug counts, four sources, each
  its own table with the command that reproduces it: S1 the README's "Bugs
  introduced by this refactor" (16), S2 the §22 review (20), S3 my own
  21–23/11 mistakes (13 = 12 + 1 defect), S4 `fix` commits since the port
  (21 — the `--since` needs a time, `'2026-09-21 00:00'`; without one git
  takes the current time of that day and drops `edb962a`).
- The double check corrected 15 claims I had written unchecked; after F3
  (part 7) its P7.1 follows the new token filter.

### 7. A review of all of `src`, and its fixes (1083 → 1095)

The user: review all of `src` by the prompt, one agent allowed for P10;
then "fix hết đi"; chose: an Import must not delete on other computers,
update the plan and handover, F1 in both directions.

- **How:** P1–P9 inline (class sweeps over `send-resources` and `core`,
  deep reads of the paths that act on the game); P10 by one read-only agent,
  every 🔴/💡 rechecked at its line. Measured first: 1083 tests, both
  typechecks 0, prettier (3 old test files off), both bundles build.
- **Coverage:** **deep-read** — `handleSendResource`,
  `features/auto-build.ts` (list pruning to `handleUpgradeBuilding`),
  `core/task-queue.ts` (`TabLock`, `TaskRunner`), `queue-note.ts` (merge,
  claim, notepad writes), Pirate's capture path, `gotoTown`, Import
  (`core/data-transfer.ts` and its UI), `core/bug-report.ts`'s global error
  handlers; **class sweeps only** — `core/ikariam/http.ts`,
  `features/auto-wine.ts`, `features/wine-distribution.ts`, `ui/panel.ts`,
  `core/ui/window.ts`, `game-state.ts`, `town-cache.ts`,
  `features/summary-account.ts`, `features/transport-buttons.ts`, `tools/`;
  **Empire Overview** — its sweep hits analysed (part 8), the remaining
  ~12k lines **not deep-read**.

| # | Problem | Fix | Where | Tests (red when broken) |
| - | ------- | --- | ----- | ----------------------- |
| F1 | Pirate waited only for its own tab's runner; Pirate's lock (taken at Start/Resume) and the runner's (taken at load) can sit in different tabs | hold check `runner.isBusy \|\| isRunnerBusyInAnyTab()`; a per-account `ikaPirateCaptureOut` mark (`runtime`, 60 s, past the 15 s request timeout) around `sendCapture`; `mayRunQueue` waits on it | `app.ts:1264`, `:256`; `pirate.ts:614`, `:631`, `:695`; `core/data-transfer.ts:106` | 4 tests + the export table; six breaks, each red |
| F2 | The upgrade handler let `TownSwitchPendingError` throw: five throws in ~5 s, dropped, "task dropped" notice | caught → `endTownTurn` (the shipment handler defers: an order has no next lap) | `features/auto-build.ts:552` | 1 test, red on the snapshot |
| F3 | Crawl files carried the session token (a hidden `actionRequest` field, `url`) | `crawlFileText` = `redactTokens` with the model's token, the tool's newest and every `input[name="actionRequest"]`; one `saveCrawlFile` for every crawl file | `send-resources/diagnostics.ts:733`, `:753`; `app.ts:712` | 3 tests; no redaction → 3 red, no form fields → 2 red |
| F4 | An Import overwrote the build list, and the next sync deleted on other computers what the file lacked | `forgetBuildListBase()` after an Import **whose file holds `listAutoBuild`** and wrote something: the base's upgrades go, its shipments stay | `queue-note.ts:704`; `ui/data-transfer-ui.ts:166` | 4 tests; a no-op, the whole base, or ungated → each red |
| F5 | `mockClear` with `…Once` answers (leaks into the next test) | `mockReset` + the default `{status: "go"}` | the `beforeEach` of `auto-build.test.ts`, `send-resources.test.ts` | a temporary test leaving a `Once` unused: 2 red with `mockClear`, 0 with `mockReset` (removed) |
| R1–R3 | Plan-section references in three comments | removed; `grep § src tools` = 0 | `send-resources.ts`, `queue-note.ts`, `http.test.ts` | — |
| Q1–Q5 | An inline user-facing sentence; an unreachable fallback; 7 unused exports; `any` in new tests; an unexplained z-index | `ELEMENT_CRAWL.notFound` (`send-resources/messages.ts:508`); `CodeCrawl` a union narrowed with `"error" in capture`; exports dropped; `SavedCrawlFile`; `ELEMENT_CRAWL_BOX_Z_INDEX` (`ui/dialogs.ts:899`) | — | both typechecks |

- **Trade-offs:** F4 (the user's choice) — a level deleted elsewhere after
  the export can come back from an older file; F3 — crawl files no longer
  show which token a form carried. F1 narrows the two-tab race (both tabs
  checking at once, §37 part 7), it does not close it.
- **Not findings (deliberate, documented in the code):** the
  freighters-max `?.click()`; a shipment taken as sent after its submit
  (rather lost than sent twice).
- **My mistakes in this round:** F4's first test expected `Warehouse 22`
  (the notepad gives `Position 8 22`); `!capture.ok` did not narrow
  (`strictNullChecks` off in the base config); F4 first ran ungated (the
  advisor caught it); an F1 test title claimed "or too old" and tested only
  "cleared"; the first sweeps covered only `send-resources` and `core`; all
  session I had run `tsc -p .` without the strict config; the P10 agent
  wrote a grep file into the scratchpad.

### 8. Notepad copies named; one toast; Empire Overview (1095 → 1102 → 1107)

The user: "sửa 1 đi, 2 gộp lại, 3 phân tích tiếp", then "Empire Overview:
đã phân tích, CHƯA sửa -> sửa đi".

| Change | Where |
| ------ | ----- |
| A copy from the notepad (`Position 8 22`; the notepad carries no names) is named after its slot's building once the slot was read and has a name; `removeCompletedUpgrades` does it first, so a level already built comes off instead of being upgraded once more. A rename alone is saved and does **not** write the notepad | `nameNotepadCopies` `features/build-queue-validation.ts:78`; called at `features/auto-build.ts:287` |
| A refused scan: a caller passing `onRefused` reports it, otherwise the scan toasts as before — Crawl Wine no longer shows two toasts | `features/auto-build.ts:755` |
| `readGameCount`: drops the game's own thousands separator (`thousandSeperator`; `getLocalisedString` answers with the key when it has no value → `","`), reads `1.2k` (the mark that is not the separator is the decimal point), skips text before the first digit, `NaN` with no number | `empire-overview/utils.ts:51` |
| Used at six sites, each with an inline comment per the port files' convention: `parseUnits` (units in training — `parseInt` of a match array: `"1,234"` → **1**, measured in node), units available, scientists, units on the move, idle ships, action points | `game-api.ts:831`, `:867`, `:1306`, `:1482`, `:1807`; `models/city.ts:235` |

- **Tests:** naming +7 (3 pure, 2 pruning, 1 handler — `Position 5 25` on a
  level 25 slot is not clicked, 1 notepad — pins existing behaviour); red:
  the snapshot's `auto-build.ts` → 3, never naming → 1, naming every entry →
  2, an empty name → 1. The toast: "tells the caller why…" **rewritten**,
  red on the code before. Empire Overview +5 (3 on the helper; 2 through
  the board: a training batch of `1,234` via `parseBarracks`, `1,234`
  scientists via the Town Hall); `game-api.ts` at `HEAD` → 2 red, a helper
  keeping the separator → 4 red. **No test of their own** for units
  available, on the move, idle ships, action points (one call each, checked
  by diff).
- **The Empire Overview analysis before the fix:** 0 candidates in 26
  `innerHTML` reads in `parseCityMilitary` (separator stripped), 2
  `script.innerHTML`, 8 `JSON.parse` (in a try, in `parseViewData`'s try +
  `reportBug`, or an isolated subscriber), 1 `void` (the
  `unhandledrejection` handler), 1 `setInterval` (returns its canceller), 1
  `.html()` (the board's own tooltip). The `parseInt` sweep was **partial**:
  121 calls, a one-line regex matched 5, one more found by reading.
- **Why the naming:** `completedUpgrades` never prunes a placeholder (the
  name does not match), and `handleUpgradeBuilding` does not compare the
  slot's level with the label — a placeholder at a level already built was
  upgraded once more; true of every notepad copy, F4 adds a way to make
  them. Idle ships: the header may write `1.2k` (`readNumberOrNull` in
  `core/dom.ts` handles a `k`); `NaN` keeps the callers' `|| 0` as before.
- **Limits:** another town's names in the dialog come from the server
  (`fetchTownSlots`);
  where they differ from the page's `title` (`` ` ``, `’`) a renamed entry
  will not match on the visit — never pruned (safe), so for those buildings
  an extra level is not ruled out. After a rename the lap task's label no
  longer matches and the visit takes the town's first saved entry (normally
  the same upgrade). **Not fixed:** `getLocalizationStrings`
  (`game-api.ts:483`) `JSON.parse`s the body of the page's `JSON.parse('…')`
  string (`\'` is not valid JSON), reached only when
  `unsafeWindow.LocalizationStrings` is missing — unproven. My
  mistake: the first test expected `"1,2k"` → `NaN` with a dot separator;
  the comma is then the decimal mark.

### 9. The bug report of 23/11 11:46: switches lost right after "Back to the town view" (1107 → 1116)

The user: "check sample/ikariam-bug-report-Smalldevil-2026-11-23-04-46-02.json",
then "sửa đi".

- **In the log:** all 4 switches sent within a second of "Back to the town
  view" (11:43:08 → M-Argos, 11:43:36 → M-Rhodes, 11:44:03 → M-Eretria after
  both a shipment's and the keep-alive's click, 11:44:47 → M-Rhodes)
  "reloaded into another town" 1–3 s later; all 7 switches with no such
  click before them were answered; the one at 11:45:21 (after such a click)
  has no outcome (the switch trace keeps 5). A notepad write moving the
  token sits just before each failure. Five "Notepad not updated before
  acting: Failed to fetch" also follow such a click (a claim cut off;
  nothing written this time). Possible by the code, not seen: the claim's
  save lands, then the page dies before `saveBase`, and the next sync takes
  the notepad's reduced amount for a shipment never sent.
- **Cause, inferred from the timing:** the click reloads the page 1–3 s
  later, and the runner had already started the next task and sent its
  switch on the dying page. §6's open race (§27); its first fix (waiting in
  the handler) sent one shipment eight times and was reverted.
- **Entry #9 is F2 live** (five throws in 4 s, dropped), on a build from
  before F2's fix.
- **The other entries:** known — "Script error." (cross-origin, 67 + 5),
  `maxSci` (4), `infoBox` (10, the game page's own inline handler),
  `reading '0'` in `culturalPossessions_assign` (2); new and small —
  `reading 'model'` in `ResourceProduction.updateProd` at load (20/11,
  once).

| Change | Where |
| ------ | ----- |
| `backToCity`, when it clicks, marks the page as **leaving** for 8 s (in memory — the reload ends it; it expires if no reload comes); `backToCity(…, false)` does not mark | `PAGE_LEAVING_HOLD_MS` `navigation.ts:650`; `isPageLeaving` `:662`; `backToCity` `:671` |
| Waiting on the mark: the runner (`mayRunQueue`), the keep-alive (`setReloadGuard`), Pirate (hold check), the notepad's change sync (a finished task's `queueChanged` arms a sync 2 s later, as the page reloads — added after the advisor pointed it out) | `app.ts:256`, `:1257`, `:1264`, `:1272` |
| The branch that waits for the town view to find the port does not mark | `features/send-resources.ts:193` |
| `updateProd` returns while `ikariam?.model` is missing | `empire-overview/resource-production.ts:63` |

- The handler still returns `done` at once, so the task has left the stored
  queue before the wait — not the eight-times bug.
- **+9 tests:** 3 in `navigation` (marked and expiring; `false` does not
  mark; no link, no mark), 1 in the shipment handler (the port branch —
  asked as of the click, since `run` lets the clock pass the hold), 4 in
  the app (the runner does not drain for 8 s, then does; the keep-alive
  guard; Pirate's hold check; the notepad sync hold), 1 in Empire Overview.
  Breaks: the runner, keep-alive, Pirate or the notepad sync ignoring the
  mark, or the port branch marking → 1 red each; no mark at all → 4 red; no
  `updateProd` guard → 1 red.
- **My mistakes:** the first `navigation` test used the real clock (1–2 ms
  apart); the first port-branch test stayed green when broken (the mark had
  expired by the time it asked); the new comment cited `§27` (rule 11, an
  hour after R1–R3) — all fixed.

### 10. Not measured

- **The review is not finished:** a deep read of Empire Overview's
  remaining ~12k lines and of the files swept only (part 7, Coverage).
- **Layout on the game:** one row per building, the queue column inside its
  box; the transport table on the right after `clear: both`; the 520 px
  block; the frame sizing to its content in every dialog (a narrow one such
  as Pirate's 400 px may now be under 480 px; the header and footer may
  stay 480 px; a wide one may run past the right edge of a small screen);
  the Crawl by id box (`z-index` 30,000).
- **Crawl by id:** a page CSP against JS mode; rule matching time with 300
  elements.
- **F1:** the two-tab race remains; a submit refused for a stale token is
  still taken as sent.
- **Part 8:** whether the game writes a separator or a `k` at the six
  Empire Overview count sites; server names differing from page names.
- **Part 9:** the 1–3 s reload is measured only after "shipment sent". The
  mark also follows the drain ("the queue ran dry"), Scan's walk ("building
  scan finished"), "Auto Build needs the town view" (`retry`) and the
  keep-alive — a click among them that changes the view without a reload
  holds the runner up to 8 s each time (slower, not wrong). Whether 8 s is
  enough is not measured.

**To try on the game (reinstall both userscripts from the 15:40 `dist/`):**

1. Auto Build Settings: one row per building, `−` right of `+`, the queue
   column inside the scroll box; Clear All empties only the town picked in
   the dropdown.
2. Transport Settings: the table right of the form, scrolling when long,
   the Amount block at most 520 px with `…` on a long sum; Clear All
   empties every row.
3. Crawl → By id: HTML on `ikaMationTransporterDialog` with Transport, Auto
   Build and Pirate Settings open (send the files — the frame's header and
   footer); JS `ikariam.model` — search the file for the live token (it must
   not be there); JS on a barracks page with units in training:
   `[...document.querySelectorAll('#unitConstructionList .army')].map(e => e.nextElementSibling.textContent)`
   (a separator or a `k` means E1 was real).
4. A queue with several shipments, then Auto Build: no "Switch to … sent"
   in the same second as a "Back to the town view"; a Bug Report afterwards
   shows no such "reloaded into another town"; if a switch still fails, the
   upgrade visit ends ("next town") instead of "task dropped".
5. Two tabs: Start Pirate in the tab not running the queue — its capture
   waits while the other tab has a building or shipment form open.
6. Import an export holding a build list: entries only another computer
   has are not deleted.

---

## 39. 24/11: why `dist` keeps growing; the extension bundle drops its comments

**NOT committed when written; committed since as `d66a890` (docs `b3c960f`),
pushed (checked 26/11).** `build/build-extension.mjs` (+4 lines) and these two
documents. `git fetch` on 25/11: `origin/refactor` = `HEAD` = `07275df`.
The real `dist/` is **not rebuilt** (the project asks first; since rebuilt
by the user, 25/11 17:01 — §1 Build). Every
measurement below was built into a scratch folder — a `git archive` copy
of each commit with `node_modules` linked in — so the user's `dist/` was
not touched. Plan: §2.AO (Vietnamese, with the user's words).

The user asked why the built files keep getting longer although the
source "did not grow much", to double-check it, and whether it can be
optimised; after the report the user chose "A".

### 1. The growth is real code

Six points in history, built with the project's own configs (only
`outDir` changed):

| Commit    | Date  | Send Resources source | Send Resources `dist` | Empire Overview `dist` |
| --------- | ----- | --------------------- | --------------------- | ---------------------- |
| `180fead` | 04/10 | 351 KB                | 151 KB                | 503 KB                 |
| `455047d` | 22/10 | 370 KB                | 158 KB                | 505 KB                 |
| `9a03cca` | 05/11 | 497 KB                | 227 KB                | 507 KB                 |
| `b4e420d` | 11/11 | 504 KB                | 230 KB                | 507 KB                 |
| `44eb873` | 21/11 | 529 KB                | 241 KB                | 507 KB                 |
| `07275df` | 23/11 | 566 KB                | 260 KB                | 508 KB                 |

- The userscript build already strips comments (25 comment lines left in
  `dist`, all of them the `==UserScript==` header), so `dist` tracks
  **code**, not comments.
- Code of `src/send-resources` + `src/core`, comments removed with
  `ts.transpileModule` (`removeComments`) and indentation dropped:
  **162,535 → 272,303 bytes (+109,768, +68%)** from `180fead` to HEAD; the
  source with comments grew by 212,288 bytes.
- Largest contributors (code bytes): `queue-note.ts` 0 → 20,280 (new),
  `features/pirate.ts` 0 → 16,403 (new), `ui/dialogs.ts` 10,938 → 22,512,
  `app.ts` 13,023 → 24,003, `diagnostics.ts` 3,982 → 11,695, `messages.ts`
  9,538 → 17,070, `features/auto-build.ts` 10,672 → 16,954,
  `features/auto-wine.ts` 6,177 → 12,329, `core/ikariam/http.ts` 6,720 →
  12,444, `navigation.ts` 5,756 → 10,722.
- **Empire Overview is flat** (~505 KB): ported legacy code — `debug.ts`
  is 122 KB (28% of its code), 19 base64 PNGs, long HTML/CSS template
  strings (9 lines over 2,000 characters, 96 KB).
- The old commits were built with today's `node_modules`, so the table
  shows source change only, not toolchain drift.

### 2. The user's `dist/` userscripts are reformatted by prettier after the build

- Prettier over a HEAD build gives a file **byte-identical** to
  `dist/Ikariam Send Resources.user.js` (`diff` 0 lines, 288,424 bytes);
  Empire Overview comes out at exactly 546,517 bytes. The raw builds are
  259,615 / 508,016 bytes, tab-indented.
- Cost: **+28,809 bytes (+11%)** for Send Resources, **+38,501 (+7.6%)**
  for Empire Overview.
- `npm run build` does not do it: `node build/build.mjs userscript` on a
  copy gives the raw, tab-indented file byte for byte. `npm run format`
  covers `src/**/*.ts` and `build/**/*.ts` only.
- `stat` (observed only): the extension was written at 16:00:45, the
  Empire Overview userscript at 16:00:48, Send Resources at 16:00:50 —
  the reverse of the order `build.mjs` builds them in. That alone proves
  nothing (separate `build:extension` / `build:userscript` runs would give
  the same order); the evidence is the byte-identical prettier output.
  **What reformats them is not known** (the user has not asked to look —
  option C).

### 3. The change: the extension bundle drops its comments (option A)

| Change | Where |
| ------ | ----- |
| `comments: false` in each extension entry's `rollupOptions.output`, with an English comment on why | `build/build-extension.mjs:96-99` |

- The option name was checked in rolldown's types
  (`node_modules/rolldown/dist/shared/define-config-BhJ90aEv.d.mts:882`,
  `comments?: boolean | CommentsOptions`; `false` strips every comment),
  not taken from memory.
- **Measured on a copy, built with the edited file:** `send-resources.js`
  408,595 → **261,589 bytes (−36%)**; `empire-overview.js` 563,848 →
  **509,513 (−10%)**. JSDoc 0 / 0 (before: 647 `/**` lines in Send
  Resources); `#region` markers kept, 41 / 36; `node --check` ok on both;
  no rolldown warning.
- **No licence text lost:** the old bundles had one match for
  `@license|/*!|//!|@preserve` — the jQuery UI CSS header, which sits
  **inside a string** passed to `GM_addStyle`; the new bundle still has it
  (grep 1). Neither bundle has a `#region node_modules`: no dependency is
  bundled.
- `npx vitest run`: **1116 passed (1116)**; no test touched.
- `prettier --check build/build-extension.mjs` fails, **already at HEAD**
  (lines 48 and 158) — not from this change.

### 4. Not chosen

- **B. Minify the userscripts:** Send Resources 260 → 148 KB (−43%),
  Empire Overview 508 → 351 KB (−31%); gzip 51 / 113 KB (unminified 71 /
  129 KB). The price: stack traces in bug reports and crawl error files
  become close to unreadable (426 lines, renamed functions), and
  Tampermonkey applies no sourcemap. Not recommended.
- **C. Find what reformats `dist/`:** −29 KB / −38 KB with no code change;
  still open.

### 5. My own mistake

- The 23/11 report told the user to rebuild because `dist/` lacked
  `349d8f3`. True of the 15:40 build (`ui/dialogs.ts` was edited at
  15:58:56), but the user had already rebuilt at 16:00, before that
  report: I stated the state of `dist/` from memory without a fresh
  `stat`. The current `dist/` holds it — `grep -c 'margin-left:auto'` = 1
  (userscript) / 2 (extension) — and matches a HEAD build run through
  prettier (part 2).

### 6. Not measured

- Loading the extension in Chrome after the change. Indirect evidence
  only: the userscript has no comments either and runs, so no code reads
  its own comments at run time — but it has not been tried.
- Load or parse time of any option.
- What reformats `dist/` after the build.

**To do:** `npm run build:extension` (or `npm run build`), then Reload on
the extension's card in `chrome://extensions`.

---

## 40. 25/11: Crawl Page and Crawl Research; what their files settled; L and P decided

**NOT committed when written; committed since as `6ad3365` (code and tests)
and `b3c960f` (documents), pushed (checked 26/11).** As written: `src/core/ikariam/http.ts`, `src/send-resources/app.ts`
(+ `app.test.ts`), `diagnostics.ts`, `messages.ts`, `ui/dialogs.ts`
(`git diff --shortstat -- src`: 6 files, +1048/−31) and these two
documents; §39 is still uncommitted too. In the user's `dist/` of 25/11
17:01–17:02 (§1 Build). Every `file:line` below is at `6ad3365`. The user ran both crawls on the game. Plan:
§2.AP (Vietnamese, with the user's words). 1116 → 1125 → 1127 tests, 40
files; `tsc` with `tsconfig.json` and `tsconfig.strict.json` exit 0;
prettier clean on the touched files; `grep -rn "§" src tools` = 0.

### 1. The request, and what was chosen

The user pasted the "waiting on the user" list (P, L, R, V, the rest of U,
§38's steps) and asked to "fix the crawl feature to get the information
needed". R is a decision and §38's steps are tries on the game, so neither
can be crawled. Asked first, the user chose:

- **P and L:** a new **Page** crawl — the player opens the screen, the tool
  saves it.
- **V:** a new **Research** crawl that asks the game itself.
- **U:** unchanged — the help page lists 50 levels around the account's own,
  so a crawl cannot reach further.

### 2. Changes

| What | Where |
| ---- | ----- |
| Crawl kinds `page` and `research`; `PAGE_CRAWL`, `RESEARCH_CRAWL` wording | `send-resources/messages.ts:481`, `:518`, `:531` |
| `openCrawlBox` (the floating box, now shared with By id, class `CRAWL_BOX_CLASS`), `openPageCrawlBox` / `closePageCrawlBox` (`#ikaPageCrawl`) | `ui/dialogs.ts:953`, `:969`, `:978` |
| `crawlPage`: URL, title, every `form` outside the tool with each field (`input, select, textarea, button`, hidden ones too, value, checked, visible), its HTML (20,000 characters), `visibleControls` (the tool's own left out), the body's HTML without `TOOL_UI` (this script's window, launcher, dialogs, crawl boxes, `#empireBoard`, `#ika-toast-stack`), scripts or `data:` pictures, cut at 2,000,000 characters with `truncated` | `diagnostics.ts:858`, `TOOL_UI` `:760`, `PAGE_CRAWL_MAX_HTML` `:763` |
| `visibleGameControls(leaveOut)` taken out of the shipment-form capture; Bug Report's output unchanged | `diagnostics.ts:147` |
| `collectResearchViews`: per town (`ownTownIds`) the Town Hall (the scan's request), then `academy` and `temple` where `slotOfBuilding` finds them in its `position`; once `palace`, `researchAdvisor`, every research track (`askEveryResearchTrack`), `finances`; a failed request kept with its error; the selected town put back if it moved; every answer's token collected | `diagnostics.ts:999`, `:971`, `:1092` |
| `researchTracksOf` reads the advisor's tabs; the open track is asked last; none switched without one | `diagnostics.ts:927` |
| `crawlFileText(payload, moreTokens)`; `saveCrawlFile(…, moreTokens)` | `diagnostics.ts:1147`, `app.ts:812` |
| `crawlResearch` (refusal, file, toast with the count of views and failures), `runPageCrawl`, the `CRAWLS` entries and `crawl.page.run` / `crawl.page.close` | `app.ts:663`, `:714`, `:764`, `:1221` |
| `tokenInEntries` exported | `core/ikariam/http.ts:218` |

The research file: `ikariam-crawl-research-<account>-<UTC>.json` —
`server`, `towns[]` (`cityId`, `name`, `townHall`, `buildings.academy`,
`buildings.temple`), `palace`, `researchAdvisor`, `researchTracks`
(`tracks`, `active`, `restored`, `skipped`), `finances`, `selectionMoved`;
each view `{ request, response }` or `{ request, error }`. The page file:
`ikariam-crawl-page-<account>-<UTC>.json`.

### 3. Tests

`app.test.ts`: `describe("Crawl page")` (4) and `describe("Crawl research")`
(7), inside "the Crawl dialog"; the test listing the crawl kinds now lists
six. The research tests fake the game through `fetch`: two towns, every
answer a new token also in a hidden form field, the advisor's tabs.

**Seen red, one break at a time** (`break-crawl.mjs`, `break-tracks.mjs` in
the scratchpad, each run under a `-t` filter — partial runs; `md5sum -c` /
`cmp` OK after): the token collection, the busy-in-another-tab refusal, the
Academy lookup, a failed request stopping the crawl, the selection restore,
the board left in, hidden fields left out, scripts left in, `truncated`,
`data:` pictures left in, Page run from the dialog instead of a box, the
tool's buttons in `visibleControls`, the open track not last, switching
with no open track, no `templateView` — 15/15 red.

**Coverage gaps:** only the "busy in another tab" refusal is tested (not
the running runner, the leaving page, the Pirate capture); Page's
`ok: false` path; the advisor request itself failing; `restored: false`.

### 4. What the files settled

The facts are in §2 ("Added 25/11"). The comparison with the board's code:

| Board formula | Game, six towns |
| ------------- | --------------- |
| Max population `floor(10·TH^1.5)·2+40` + Holiday 50 + Economic Future 20/level, + Well Construction 50 + Utopia 200 with a Palace (`models/city.ts`, `_getMaxPopulation`) | matches 6/6 (+70 without a Palace, +320 with) |
| Scientist gold `6 + researcherCost − 3 × Letter Chute` (`models/city-research.ts`, `_researchCostModifier`) | 4 = 6 + 1 − 3; Finances −488 / 122, −276 / 69 |
| Tavern `basicBonus[level]`, museum `basicBonus[level]`, treaties 50 × goods | match 6/6 (448/430/266, 590, 700 = 14 × 50) |
| Wine served: `wineBonus[i]` where `wineUse[i]` is the gross consumption ±1 | matches 6/6 (255 → 1644, 216 → 1485, 198 → 1408, 181 → 1332) |
| Research 25 × Holiday + 10 × Economic Future, + 250 with a Palace | game: research +35 everywhere, capital +250 counted in the capital only — totals equal |

**My own mistakes:**

- **The "+250" finding.** From the first research file I told the user the
  board was 250 short in the five towns without a Palace; the user chose to
  fix it. The row I read is `invisible` there. Re-adding the rows against
  the game's total showed it; the code was left alone. Read a row's class,
  not just its text.
- The first fixture lacked the cities' `id`, so `ownTownIds` saw no town
  and the tests asked for nothing; `openCrawl` deletes `window.ikariam`, so
  the fake game had to be set up after it.
- `.at()` in the tests broke the typecheck (`lib` before es2022).
- An assertion on the box's buttons first checked `data-ika-action`, which
  `visibleControls` does not keep — it could not fail; rewritten on the
  button's text and seen red.
- `researchTracksOf` was exported with no caller outside its file; the
  `export` was dropped.
- Writing this up I first gave 30 requests for one Research run; counted,
  it is 20.

### 5. L and P

The second pair of page files caught both screens (§2). The user: **L —
"needs tactics, the player fills it in"**; **P — dropped**, the game
already asks for a security word. `barbarian.ts`'s comment
(`src/send-resources/features/barbarian.ts:24`) calls the skipped first
`li` "the label" — it is the gold; skipping it is right, the comment is
not. Not changed.

### 6. Not measured

- Whether a track switch changes the tab the player sees in the advisor,
  and whether asking the open one last puts it back (`restored: true` only
  means the request was answered).
- `wineSpendings`: which measurement holds (§2).
- Priests, a government malus, research levels above 1, another account.
- The research file's size beyond this one (2,102,024 bytes for six towns,
  20 requests: six Town Halls and six Academies, the Palace, the advisor,
  five tracks, Finances).
- A scan running alongside Research is not refused.

---

## 41. 26/11: what needed neither the game nor the user — `8d0293d` written up, five crawl tests, two docs brought up to date

**Committed 28/11 with §42** (code `3a7d2ae`, the documents in the commit
after it, `64a1135`; pushed 28/11). When written, NOT committed: `src/send-resources/app.ts` and `diagnostics.ts` (two
comments), `app.test.ts` (+5 tests), `features/barbarian.ts` (a comment),
`README.md`, `project-summary.md` and these two documents. §39 and §40 are
committed and pushed (§1). Plan: §2.AQ. 1127 → 1132 tests, 40 files. Every
`file:line` below is at the uncommitted working tree of 26/11.

The user asked what in the plan was still undone, then: "whatever can be
done now, do it". What needed neither the game nor a decision:

### 1. `8d0293d` (03/11), written up at last

`fix: put the tool's new session token into the page, and send a refused
town switch again once` — `core/ikariam/http.ts`, `send-resources/navigation.ts`
and their tests, +250/−16, 882 → 888 tests. Committed and pushed on 03/11,
with no section in either document until now.

- **Why:** an action of ours (Upgrade now on the board, the notepad's save)
  moves the session token on the server, but the page kept the old one, so
  the page's next town switch was refused as "The last action was invalid"
  and stayed in its town (§2, "Added 03/11").
- **`adoptToken`** (`core/ikariam/http.ts`): every token a request of the
  tool's is answered with goes into `ikariam.model.actionRequest` as well
  as the module's own copy; `actionRequestToken()` now prefers the model's
  (`pageModelToken() ?? latestToken`) — the other script's copy and the
  page's own requests move it there. A frozen model is caught; the module's
  copy is the fallback.
- **A refused switch is sent again once** (`resendRefusedSwitch`,
  `send-resources/navigation.ts`): when `watchTownSwitchResponses` sees a
  `changeCurrentCity` answer with `provideFeedback` type 11 and no reload,
  for the switch `gotoTown` noted (`ika_pendingTownSwitch` now carries the
  `cityId` and a `resent` flag), within the 30 s landing window, and the page
  still not in the town, the form is sent again after 300 ms. A switch the
  player made by hand is left alone.
- **What it superseded:** two decisions in §5 (29/10: "the token is not
  written into the game's model"; §30: not "push the new token into the
  page") — annotated there.

### 2. The Research crawl's token comments corrected

§40 and its code said every Research answer rotates the token, and gave
that as the reason for the refusal. `8d0293d` measured that a view does not
move it; a research track switch (`noViewChange`) has not been measured.
The comments of `crawlResearch` (`app.ts:658`) and `collectResearchViews`
(`diagnostics.ts:994`) now say so; the refusal and the token collection
stay, as precautions. §5 ("Added 25/11") is annotated.

### 3. Five more crawl tests (1127 → 1132)

`app.test.ts`, in "the Crawl dialog": Research refuses while a Pirate
capture is out, and while the task queue runs in this tab (`openCrawl` and
the research helper now take the timer flags); Research switches no track
when the Research Advisor itself was not read (`skipped` names it);
`restored: false` when the open track's request failed; Page saves
`ok: false` with the error when the page cannot be read. **Seen red, 5/5**
(`break-gaps.mjs` in the scratchpad, each under a `-t` filter — partial
runs; `md5sum -c` OK after): the Pirate condition removed, the runner
condition removed, Page's `catch` rethrowing, `skipped` blanked,
`restored` always true. **Still untested:** the refusal while a page is
leaving.

### 4. `barbarian.ts`

The comment above the village's sum (`features/barbarian.ts:24`) called the
skipped first `li` "the label"; it is the gold (§2, "Added 25/11"), which
needs no ship. Reworded; the fleet's list is not captured, and the comment
says so. No behaviour change.

### 5. `README.md` and `project-summary.md`

Both were behind from §36. Brought up to §40 with the figures measured on
26/11: 29,619 lines of TypeScript outside tests (core 4,133 · send-resources
12,471 · empire-overview 12,867 · extension 148), 21,151 lines of tests in
40 files, 92 commits, 79 since the port, versions unchanged (21.0.0 / 2.1.0
/ 2.1.0). Both pass `prettier --check`.

- **`project-summary.md`:** against `b3c960f`; sizes, commit count, the tree
  (`build-queue-validation`, `docs/prompts/`); "built after the port" to
  26/11 — Pirate's town switch and hold release, Auto Build Settings per
  town, the 22–23/11 round, the extension without comments, the By id, Page
  and Research crawls; the gross wine figure qualified by 25/11; "run on the
  game" gains Pirate's GET and captcha answer (11/11) and the V comparison;
  the bugs of 11/11, 21/11, 23/11 and the 22–23/11 review; Status 26/11;
  Remaining work rewritten (P, L, `8d0293d` and README drift out;
  `wineSpendings` and the rest of the review in).
- **`README.md`:** §2.A–§2.AQ; the tree (`build-queue-validation.ts`, the
  crawls in `diagnostics.ts`, the crawl boxes in `dialogs.ts`,
  `docs/prompts/`); sizes; the `canRun` comment as `mayRunQueue` reads now;
  Crawl under "Getting a report out"; `wineSpendings` under "Still
  unverified"; "Measured facts first" on the token and the wine figure.

### 6. Not done, and why

- **The rest of the `src` review** (§38 part 10: a deep read of Empire
  Overview's ~12k lines and of the files only swept): large enough to want
  agents, which need the user's go-ahead first.
- Everything that needs the game or the user is unchanged (§6, and plan §5).

## 42. 26–27/11: a four-agent review of the whole tool, and every finding fixed but one

**Committed 28/11** (code and tests `3a7d2ae`, these documents in the commit
after it, `64a1135`; pushed 28/11). When written, NOT committed (with §41's files): 32 files under `src` and `tools`
(`git diff --shortstat -- src tools`: +1687/−458) and one new test file,
`src/empire-overview/models/city.test.ts`; `README.md`,
`project-summary.md` and these two documents. Plan: §2.AR. 1133 → 1187
tests, 40 → 41 files; **after part 10: 35 files under `src` and `tools`
(+1788/−477), 1192 tests.** Every `file:line` below is at the uncommitted
working tree of 27/11.

**How it was checked.** `npx vitest run`: 41 files, 1187 passed. `tsc`
with `tsconfig.json` and `tsconfig.strict.json`: exit 0. `prettier
--check` on every changed code file but `src/core/ikariam/http.test.ts`
(off-format at HEAD; the new tests were appended to the HEAD version, +162
/ −0). `grep -rn "§" src tools`: 0. ~~**Every behaviour fix under `src` was
seen red**~~ **Corrected 27/11 (part 10): not every one** — two branches
stayed green under a break until tests were added in part 10. Each fix was: the fixed line broken on purpose, the test run under a `-t`
filter (partial runs), the file restored and `md5sum -c` OK — the scripts
are `break*.mjs` and `b*.json` in the session's scratchpad. The changes to
`tools/collect-dom-report.js` have no test of their own (its test file
still passes, and covers neither the coordinates nor
`actionRequestRotated`); comment changes and dead-code removals rest on the
full suite and both `tsc` configs only. Nothing was tried on the game, and
`dist/` was not rebuilt.

### 1. The review

§41 left the rest of §38 part 10's review waiting for the user's go-ahead,
since it needed agents. The user approved a proposal of four read-only
agents, each taking one area: Send Resources and core, Empire
Overview's response path (`game-api.ts`, `main.ts`, `database.ts`), its
`render.ts`, and its models. About 965k tokens. Their findings were
merged, and each one was checked at its line before it was reported. The
agents' mistakes found that way: `iSci` does exist (`models/city.ts`); the
incoming-army filter is in `global-data.ts`, not where the agent said.
One agent printed 160 characters of `sample/1/response.txt`, a live token
among them, into its transcript under `/tmp`; **the user chose to leave it**.

The user: **"fix hết đi"** (fix all of it), then four answers — Import
capped at the storage room (**"Chặn lúc Import"**), towns that leave the
empire left as they are, `models/city.test.ts` may be created, the `/tmp`
token left. On 27/11 two more: a stale board tab may still save over a
newer one (**keep as is**), and the import marker stays shared by every
account in the browser (**keep shared**).

### 2. 🔴 A fetched town's data landed on the town on screen

Off the city view (island, world map), a response fetched by the tool for
another town — ▲, Pirate's town switch, a Research crawl — was read as the
town on screen's: its island id became the other town's city id, its
coordinates NaN, and the Town Hall's priests and scientists went to the
wrong town, then into storage. A fetched response is the city view of its
own town (`backgroundView=city`). `ikariam._fetchedResponse` is set for the
length of such a response (`game-api.ts:526`); while it is, `viewIsCity` is
true, `viewIsIsland` / `viewIsWorld` are false and `CurrentCityId` is the
fetched town. Reset before the response returns. Test in
`startup.test.ts`, which also checks the view and town after the response.

### 3. Session token (`core/ikariam/http.ts`)

- A token is taken only when it differs from the one sent (`absorbToken`,
  `:256`): a late answer no longer puts an old token back.
- `adoptToken` (`:219`) also writes the change-city form's hidden
  `#js_ChangeCityActionRequest`, which `ajaxHandlerCallFromForm` posts —
  §41's account of `8d0293d` did not cover that field.
- ~~Requests take their turn for the gap one after another (two at once
  both waited from the same mark before), and the gap is kept across both
  bundles~~ **Corrected 27/11 (part 10): the slot was noted only after the
  wait, so the two scripts, starting to wait from the same mark, still went
  out together. Now booked before the wait** (`waitForRequestSlot`; the
  booked time in `pageWindow.ikaToolLastRequestAt`). The token is read
  after the wait, not before.
- `postIkariamForm`: an answer that is an array still gives up its token and
  is recorded before the "not a response object" error.
- Tests: `describe("the session token between requests")`
  (`http.test.ts:779`), 6 regressions and one control.

### 4. Empire Overview, ⚠️

- **Import was undone by the board** (`database.Save` writes all three
  entries whole from memory). After an import that wrote board keys, the
  board stops saving until the page reloads (`database.ts:222`): in this
  tab through `BOARD_DATA_IMPORTED_EVENT`, in other tabs through a
  `storage` event on `ikaBoardDataImportedAt` (`core/storage.ts:104`),
  which the import writes (`ui/data-transfer-ui.ts:185`). The key is a
  `runtime` key in `core/data-transfer.ts`, so it is not exported by
  default. **My own first design listened to the board's own keys**: one
  tab's routine save then silenced every other board for good. The advisor
  caught it; a test showed it (`database-save.test.ts`, "keeps saving what
  it learns after another tab's own save", red on that design) before the
  change. **Left as before (user, 27/11):** two boards open, the last to
  save wins.
- `Load`: `globalData` checked to be an object before it is read (a
  missing entry threw in `Init` and the board never started); every town
  added before any is started (`:172`), so the offline projection sees the
  whole empire.
- ▲ stays locked while its upgrade is in flight, even when the cell is
  redrawn (`render.ts:130`, a set of `cityId:position`).
- Upgrades longer than 2^31−1 ms (24.8 days) no longer finish at once:
  `scheduleActionAtTime` re-arms in steps (`events.ts:35`). A response in an
  upgrade's last 5 s no longer puts the level back (`building.ts:137`).
- Tooltips empty instead of showing the last one's figures; the research
  total's tooltip no longer throws (`maxSci` with no town) — **this is the
  error in the real bug reports of 11/11 and before**.
- A full rebuild of the Build tab keeps the towns' names and AP.
- Town with 0 AP keeps 0; ~~`wineUse2` is searched as well~~ **corrected
  27/11 (part 10): it was searched on every server — on s303 a net 179
  had the press taken off again; now s202's own table on s202 only**; `plundergold`,
  `tavernlevel`, priests with no maximum population; storage figures follow
  a warehouse finished on the board's timer or a bonus that starts or ends
  (`models/city.ts:766`); armies on the way to a town are counted
  (`global-data.ts`); a movement reloaded from storage reads its troops.
- "Today / tomorrow" from local midnight (`utils.ts:218`).
- The `formSubmit` listener ignores fetched responses (`game-api.ts:649`).
- Startup with `ikariam.model` not there yet: `resource-production.ts:88`
  and `main.ts:149` no longer throw; `MODEL_AVAILABLE` is published when the
  towns arrive a pass after the model (`main.ts:164`).
- Finances published under the event the board listens to
  (`game-api.ts:1121`); `CITY_UPDATED` triggers a save;
  `parseCulturalPossessions` passes over a town it does not know (`:759`).

### 5. Send Resources

- **Auto Wine's Save, its source popup and Import do not queue a new plan
  while a task is being carried out in any tab** (`isQueueSending`,
  `app.ts:449`: `runner.isBusy || isRunnerBusyInAnyTab()`). Save still
  saves the settings; a toast says why. With the timer on but idle they
  queue as before — an existing test relies on that.
- **Import cuts each shipment to the room left in the town's storage**
  (capacity minus stock from the town cache, `features/auto-wine.ts:650`),
  then to whole ships; what is cut stays at the source; a full town is
  skipped; a town with no known capacity is not cut. The toast names each
  cut.

### 6. 💡

Comments corrected: `ui/panel.ts` (the window is always open; a doc block
moved onto `buildLauncher`), `features/auto-wine.ts` (two fallbacks),
`core/ikariam/http.ts` (what the old ajax probe could and could not show),
`main.ts`, `tools/collect-dom-report.js`. The probe's
`actionRequestRotated` now compares the answer's own token
(`collect-dom-report.js:772`), and its town-switch verdict strips the
coordinates from the dropdown's name (`:827`). Also fixed: `removeClass`
with commas, the deployment guard (`ikariam.CurrentCityId`), Shift+1…5
telling the board, research of 1,000/h and more, a town's name escaped
once too few times in row tooltips. Dead code removed, each with a grep
showing no caller: `render.ts` (`#helpMuseum`, `#helpShop`,
`#empire_Allianz`, the wonder tooltips and click, `wonder_size`,
`setFinanceData` and its counter, unread `className` / `costCell`, a no-op
`.html` on a row clone), `game-api.ts` (a second `case "plunder"`,
`parseMilitaryTransport`, both transport-object factories, `currentShips`,
`getLocalizationStrings`' fallback), `database.Prefix`, and in the models
`processUnitBuildList`, `clearUnitBuildList`, `getUnitTransportsByUnit`,
`subtractUpgradeResourcesFromCity`, `getPremiumTimeRemaining`. Kept on
purpose: `getUnitBuildsByUnit` (`render.ts` reads it), `removeUnit` (fixed,
tested).

**Corrected:** §2 "Added 25/11" said the board copes with a gross or a net
`wineSpendings`. It does not: a net figure equal to an entry of `wineUse`
(150 = `wineUse[18]`, 300 = `wineUse[26]`) is read as gross and the press
is taken off again. Struck through and annotated there.

### 7. Not done, and why

- **`parseFinances` still maps the table's rows to towns by key order.**
  The research crawl files that held the Finances view are no longer in
  `sample/`; the table's cell layout is unknown. Needs a new Crawl Research,
  or a Crawl Page on the Finances screen.
- Not fixed by agreement: `wineSpendings` taken off twice (needs a
  measurement), towns leaving the empire, the `Population` model
  serialised into every save.
- ~~`README.md` and `project-summary.md` are not brought up to §42.~~ Done
  28/11 (part 10).

### 8. My own mistakes this round

The storage-event design above. Test values, not the code: a tavern test
with 7, which is level 2's serving ±1; 2,345 of room is four ships, not
two. A break that changed nothing (an undefined capacity gives NaN, which
caps nothing) went green and was done again properly. A first `Load` test
had no saved settings and would have passed without the fix. The no-op
`.html` was removed before `$node` was checked (it is always a `<tr>` with
no table inside; checked afterwards).

### 9. Not measured

Nothing on the game: the token behaviour, the 5-second window, the
over-capacity delivery, two real tabs, `setTimeout` overflow in a browser.
The `collect-dom-report.js` changes: its tests pass but do not reach them;
never run in a browser. With `ikariam.model` absent
at DOM ready, the production spans' wrapper is not installed and not
retried (before, it threw).

### 10. 27/11: the change reviewed by the workflow, and every finding fixed

The user: "đọc kĩ lại rules / sau đó review source change theo
docs/prompts/review-source-workflow.md, run lần lượt, cho phép tạo agent mới
cho p10", then **"Fix hết đi"**.

**Review.** Phase 0 against `b3c960f` (= `origin/refactor`, 0 ahead / 0
behind); P1–P9 inline, P10 by one new read-only agent; REFUTE as its own
pass. Candidates: P1 3 · P2 1 · P3 0 · P4 2 (1 withdrawn) · P5 1 · P6 0 ·
P7 0 · P8 0 · P9 3 (consequences) · P10 10 (1 withdrawn).

**Fixed:**

- **`wineUse2` on every server** — my own mistake in part 4 (the review
  agent had said "s202 only"). Measured 25/11 on s303: 179, net of a level 1
  press, is in `wineUse2` and not in `wineUse`; the board took the press
  off again (177.21). Now each server's own table, as `tavernlevel` reads it
  (`models/city.ts`, `updateCityDataFromAjax`). The old test asserted the
  wrong behaviour on s303; it now runs as s202 (`ikariam._Server`, reset in
  `finally`), and an s303 test holds 179 at 179.
- **The gap between the two scripts** — booked before the wait
  (`core/ikariam/http.ts`, `waitForRequestSlot`). The per-script
  `requestTurn` chain became redundant (removing it stayed green) and is
  gone. Test with two copies of the module (`vi.resetModules()` between
  imports): sends at least 300 ms apart. That both scripts see one page
  `window` is **not measured** in a browser.
- **Three tests that were missing:** the marker's classification
  (`data-transfer.test.ts`); `plundergold` for a capital and for a colony of
  a several-town empire; Auto Wine's Save while this tab's own task
  outlasts its busy mark (a scoped `vi.doMock` of `handleSendResource`).
- **Code quality (P10):**
  - `queueWineRun`'s doc block back on it.
  - `database.Init` takes no `host`.
  - `init` in `main.ts` lost its unread first parameter, together with the
    matching `bind` argument.
  - `getWonder` and `toast_movementAdded` removed (no reader left).
  - New `var` declarations are `const`/`let`.
  - The save-trigger comment names every `CITY_UPDATED` source.
  - `stopSavingAfterOutsideWrites` renamed `stopSavingAfterImport`.

**Withdrawn after REFUTE:** the marker written when a remap is declined
(the user's 27/11 decision covers it); a toast fragment built in
`auto-wine.ts` (matches the code around it); a test name citing "bug reports
of 11/11" (it states the error).

**Left, the user's choice (28/11, "Leave it"):** `militaryMovements` in
`GlobalData` has no reader left but is saved with `globalData`, like
`Population`; old saves would bring it back on load anyway.

**28/11:** `README.md` and `project-summary.md` brought up to §42.
- **Sizes**, measured the 26/11 way: 29,673 lines outside tests (core 4,226 ·
  send-resources 12,552 · empire-overview 12,747 · extension 148), 22,612
  lines of tests in 41 files; 92 commits, 79 since the port, versions
  unchanged.
- **README:** the import marker and the board's stop after an Import; the
  `City.getWonder` row (removed 27/11); "Still unverified" gains whether
  both scripts see one page `window`.
- **Summary:** the 26–27/11 rounds and their bugs, `parseFinances` still
  open, Status 28/11 (1,192 tests; `dist/` of 25/11 has none of this; both
  userscripts build from the current tree in a scratch directory).
- Both pass `prettier --check`.

`parseFinances` stays blocked: still no capture of the Finances table in
`sample/` (only its menu links).

**Checked:**

- `npx vitest run`: 41 files, 1192 passed. `npm run typecheck`: exit 0.
  Prettier on the touched files: only `http.test.ts`, off-format at HEAD.
  Its `prettier` output differs from the file only at the old line 293.
- Both userscripts build into the scratchpad. `dist/` has none of this.
- Every tripwire was re-run against the final tree, with a `cp` backup and
  `cmp` after.
  - Each fix and each new test went red.
  - Superseded specs: the old `isBoardDataKey`, `wineUse2`, `requestTurn`
    and no-op specs. Each one's newer spec went red.
  - Swapping two `bind` arguments in `main.ts` turns 2 of the 3 retry tests
    red.

**My own mistakes in the review:**

- `-t "2^31"` matched nothing, because `-t` takes a regex.
- A first `* 950` break hit the untested Palace branch.
- A filter missed a new test's name.

Each was run again, properly, and went red.

## 43. 29/11: Build's Start Timer no longer switches on with nothing to build

**NOT committed.** `src/send-resources/app.ts` (+8), `messages.ts` (+4),
`app.test.ts` (+125) — `git diff --shortstat -- src`: 3 files, +137 — and
these two documents. Plan: §2.AS. 1192 → 1197 tests, 41 files. Every
`file:line` below is at the uncommitted working tree of 29/11.

### 1. The report

The user: "khi chỉ có queue transport mà ko có queue building, nếu bấm start
timer của transport sau đó bấm start timer của building thì timer của
building vẫn run dù ko có queue" — with only shipments queued, Transport's
Start Timer and then Build's leaves Build's timer running over nothing.

**Cause (read in the code).** Build's Start Timer set `isAutoBuildStart`
whatever was saved. The flag only goes off in `onDrain` (`app.ts:1358-1360`,
when `hasConfiguredUpgrades()` is false), and the runner calls `onDrain` only
when no task it is allowed to run is left (`core/task-queue.ts`, `tick`).
Transport's shipments are allowed tasks, so the queue never counted as
drained and Build's button read "Stop Timer" until Transport was done. Alone
with an empty list, Build's timer ran one empty lap, and `onDrain` switched
it off and **reloaded the page** ("the queue ran dry").

### 2. Chosen by the user (asked first)

**"Refuse to start"** — not "refuse, and also switch off partway once the
list is built", nor "start, and switch off on the next tick".

### 3. The change

- `build.toggleTimer` (`app.ts:1131`): switching on while
  `hasConfiguredUpgrades()` is false shows `BUILD_DIALOG.nothingToBuild`
  (`messages.ts:344`) and returns **before** any side effect. The flag stays
  off, the label stays "Start Timer", the runner is not touched, and
  Pirate's captcha hold is **not** lifted, since no timer started.
- It asks `hasConfiguredUpgrades` (no side effects), not the count from
  `enqueueAutoBuild`. That function takes the upgrade tasks out and unticks
  the account in the summary table before it counts. Both count the same
  thing: `enqueueAutoBuild` queues exactly one task per runnable town.
- "Nothing to build" covers an empty list and a list whose towns are all
  missing from the account's town dropdown; one toast covers both: "no
  saved upgrade is in a town of this account's town list". With no
  dropdown on the page nothing is filtered, as before (§37).
- Stop, Build's Start (one lap) and `onDrain` are unchanged.
- Only two places write the flag: `grep "setFlag(FLAG.isAutoBuildStart"` →
  `app.ts:1136` (the button) and `:1359` (`onDrain`).

### 4. Tests (`app.test.ts`, 1192 → 1197)

- New describe "Build's Start Timer with nothing to build"
  (`app.test.ts:322`):
  - **REGRESSION:** Transport running with a shipment queued → the flag
    stays off, the label reads "Start Timer", a toast, the runner still
    runs for Transport, the shipment is still queued.
  - Build alone → the runner does not start, and no reload after 1.1 s.
  - Upgrades saved only for a town not in the dropdown → refused.
  - With an upgrade saved → starts as before, no toast.
- Pirate: a refused Build's Start Timer keeps the captcha hold.
- Two older tests started Build with an empty list ("Build's Start does not
  turn Transport's switch on…", the captcha "Build's Start Timer"). They now
  save one upgrade first (`saveOneUpgrade`, `app.test.ts:206`); their
  assertions are unchanged.
- **Tripwires** (`cp` backup, `cmp` OK after each): the check disabled → the
  4 new tests red; the captcha release moved ahead of the check → the hold
  test red.

### 5. Checked

`npx vitest run`: 41 files, 1197 passed. `npm run typecheck`: exit 0.
`prettier --check` clean on the three code files (all three clean at HEAD).

**Findings, kept apart:** product defect — the one the user reported.
Coverage gap — no test started Build with an empty list while Transport
ran. My own mistakes — none this round.

### 6. Not done

- Build started with a list, the list built out partway while Transport
  still has shipments → the button reads "Stop Timer" until the queue
  drains. **The user chose not to fix it** (they did not pick "switch off
  partway").
- Not committed (not asked for).

### 7. Not measured

Nothing tried on the game; the toast not seen on screen. The tests call the
captured action handler, not a real click. `dist/` is still the build of
25/11 — it has neither this nor §41–§42.
