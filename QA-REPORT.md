# QA report - improvement pass

## How it was tested
Headless Chromium (via puppeteer-core + @sparticuz/chromium) against a local HTTP server serving the project at the sub-path `http://127.0.0.1:8123/lab-practical-repo/` (to simulate a GitHub Pages project URL). Script: `docs/qa/browser-tests.mjs`; last output: `docs/qa/last-run.txt`.
**Result: 41 passed, 0 failed** (34 in the first pass + 7 for the usability update below). No console errors from the site's own code.

Covered: hero/map/palette regression (orbit, 4 floaters, 8 nodes); local images load; palette (Ctrl+K, focus, inert background, search, Enter, Escape, focus return, live region, theme command); progress (status button classes, indicators, localStorage persistence after reload, reset keeps the theme setting); all 8 modules render demo + code + copy button; real GET under the sub-path (200, 215 bytes measured, JSON content-type), 404 case, POST labelled simulation; blog image + semantic tags; form native validation; external.css loaded as a real stylesheet with browser-resolved winners (ID, inline, !important, internal-only, external-only); box-model numbers; Flexbox controls (justify/align/direction/wrap) change the real container, 768 and 375 widths, burger + aria-expanded + Escape; playground animations; Bootstrap link has integrity + crossorigin; reduced-motion emulation; horizontal overflow at 320/360/390/430/768/1024/1280/1440 (home, and Labs 13-16 and 17-20 workspaces); mobile menu at 390. Desktop and mobile screenshots were viewed by eye (docs/screenshots).

## Bugs found
1. Progress status button: `paint()` reused the same `data-st` attribute for button and indicators, so the button got overwritten with the indicator class (`st s0`) and text. 
2. Lab 11-12 "external CSS" was inlined, not a real stylesheet.
3. Blog used the favicon graphic as its image.
4. HTTP example hardcoded `Content-Length: 255` (the real file is 215 bytes) and used a root-absolute `/data/` path.
5. Playground animations ignored reduced-motion; JS smooth-scroll also ignored it.
6. Copy button always said "Copied!" even if copying failed.
7. (Found by testing) In the split view the output pane was ~375px wide, so Tablet 768 and Desktop 1200 previews were silently capped and could not show their layouts.
8. No collapsible mobile menu; palette did not return focus, left the page interactive behind it and had no result announcements.
9. Flexbox demo had no wrap control and the demo burger had no aria-expanded.
10. Bootstrap CDN link had no SRI.
11. (Found in the screenshot, introduced during this pass) Desktop header had Search next to the logo; fixed with explicit `order`.

## Fixed
All of the above. Also: preview iframes auto-fit their content (blog max 620px, form max 640px, internal scroll beyond); hero loops pause when scrolled off-screen; counters respect reduced motion; tab panel has `role="tabpanel"`.

## Not tested / limits (please read)
- **Bootstrap (Lab 27-30):** the sandbox could not reach cdn.jsdelivr.net, so Bootstrap CSS never loaded in my tests. The version (5.3.8) and the CSS integrity hash were copied from the official getbootstrap.com 5.3 docs, but I did **not** verify the hash by loading the file, and the real grid rearrangement was **not** observed. Verified: the integrity/crossorigin attributes exist, the preview widths (375/768/1200) are real, and the offline notice appears. The Bootstrap JS bundle is deliberately not loaded (the grid needs only CSS).
- Not run on real GitHub Pages (only a localhost sub-path). Response headers on GitHub Pages were not observed; the page shows whatever the server returns (my local test server sent only content-type).
- Only Chromium was used. Firefox, Safari and real phones/tablets were not tested; touch interaction was not tested.
- No screen reader (NVDA/VoiceOver) testing; ARIA behaviour was verified through DOM checks only. Tabs use `role="tab"` but without arrow-key navigation (Tab/Enter work).
- Not run: W3C HTML validator, duplicate-ID audit, unused-CSS audit, contrast tool, performance profiling. The copy button's clipboard contents were not read back (only the "Copied!" status).
- Screenshots were reviewed at 1440 and 390 only; other widths were checked for overflow numerically, not visually.
- The specificity column in Lab 11-12 is computed by a simple counter in `report.js` that is correct for the demo's selectors only. The winning colour itself is always the browser's computed value.

## Usability update (review feedback)
Changes: the "LAB PRACTICAL" logo is plain text (no longer a link); progress is automatic; the lab map keeps its look but is simpler to use.
- **Automatic progress:** opening an experiment (map station, sidebar, Next/Previous, palette, "Next up" button) marks it *Practising*; viewing all five sections (Aim, Theory, Procedure, Code and output, Observations) marks it *Completed*. Viewed sections show a tick, the workspace shows "Sections viewed: n of 5", and a thin bar under the header shows overall completion. Nothing is counted on page load, and the hero "View all experiments" link does not count. The status button still works as a manual override (setting Not started also clears the viewed marks). Reset clears progress and viewed marks only (theme is kept). Stored in localStorage keys `alr-progress-v1` and `alr-seen-v1`.
- **Lab map:** same stations and look, plus a "Start with / Continue with ..." bar that opens the next unfinished experiment, an "Open" cue on every station, and clearer intro text.
- **Tests added (all pass):** fresh load = all Not started; hero link does not count; opening marks Practising; viewing 5 sections marks Completed with ticks, top bar and persistence after reload; Next-up bar opens the right experiment; manual override; reset keeps theme; logo is not a link.
- **Not tested:** the new map layout at tablet/phone widths was checked by the overflow test only, not by eye; the new auto-progress was not tested on touch devices or with a screen reader.
