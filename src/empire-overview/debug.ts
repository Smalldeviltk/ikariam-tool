/* eslint-disable */
/**
 * Mechanically ported from the original `legacy/Quản lý Ika Perseus -VN- V2.js`.
 * The logic is line-for-line the same; only the module split, the imports and
 * the type annotations are new. Fixes to genuine bugs found during the port are
 * marked inline with a comment explaining the original behaviour.
 */
import { EMPIRE_OVERVIEW_EN } from "@core/messages/empire-overview";
import $ from "./jquery";

export const debug = false;
export const log = false;
export const timing = false;
// The original had `if (!unsafeWindow) unsafeWindow = window;` so it could run
// without a sandbox. The userscript header declares `@grant unsafeWindow`, so
// Tampermonkey always provides it — and assigning to a global declaration is
// not valid under ESM anyway. Line removed.

/***********************************************************************************************************************
 * Inject button into page before the page renders the YUI menu or it will not be animated (less work)
 **********************************************************************************************************************/
// `.last()`, not the original's `:last`: jQuery 4 removed the positional
// selectors, and the extension runs on the game's own jQuery (4.0.0 at the
// last capture), where `:last` would match nothing and add no menu entry.
$(".menu_slots > .expandable")
  .last()
  .after(
    '<li class="expandable slot99 empire_Menu" onclick=""><div class="empire_Menu image" style="background-image: url(cdn/all/both/minimized/weltinfo.png); background-position: 0px 0px; background-size:33px auto"></div></div><div class="name"><span class="namebox">' +
      EMPIRE_OVERVIEW_EN.board_name +
      "</span></div></li>",
  );

/***********************************************************************************************************************
 * Utility Functions
 **********************************************************************************************************************/
