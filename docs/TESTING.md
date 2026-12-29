# Verification protocol

Independent Node model tests cover 381 individual legal widths and 145,161 width pairs; explicit inclusive ranges 160–239, 240–359,360–540 are the oracle. Available width is independently derived from a unit array after trimming padding, not the same formula copied. Separate threshold/invalid fixtures and 180 clamp pairs use nearest-integer enumeration, and history reaches 40 applications before undoing its 32 retained entries. Immutable applied values survive cap normalization.

The Playwright test suite runs four viewport widths × two motion modes and loads all canonical pages, checks local images and page overflow. In the workbench it asserts actual container type/name, actual room width, computed --specimen-mode, flex direction, gap, title size, image height and relative art/copy positions; it calculates expected rectangles independently. Native input values and all textual receipts must agree. It checks that the unchanged neighbor retains the correct mode and geometry.

Journey: initial pair200/240; set A239 then press ArrowRight to240, then241; B ArrowLeft to239; apply via Enter or tap; on a stage capable of gallery set A359, keyboard to360 and361 if available; End reaches measured cap; B Home reaches160; apply, change B, Restore, Undo and Reset. The second threshold is explicitly tested only when available; desktop fixtures and tablet provide enough width. Narrow viewport fixtures still cross the 240 threshold. No simulated CSS class assignment, no false claim of coverage where cap prevents a width.

The loopback test server uses a static file allowlist, reports a real HTTP404 for not-found, and records page errors or requests outside the source prefix. The Pages workflow uses existing Chrome, pinned checkout and setup-node, Node24 and exact Playwright1.62.1; tests must pass before upload. CodeQL scans JS/TS and Actions. Do not claim a hosted pass from local V8 tests.

Failure diagnostics: if at240 actual mode remains compact, inspect container type/name, ancestor selection, browser support and actual content width. If the mode is correct but box positions differ, check actual padding, flex basis and image dimensions. If only small devices differ, inspect actual cap and document overflow. Preserve strict checks; fix source or fixture evidence rather than loosening geometry to mask bugs. Record actual browser and viewport.

## Verified deployment receipt · 29 December 2026

[Source revision 0d7d1d8](https://github.com/brajesh31-dev/container-query-specimen-room/commit/0d7d1d8da2ed0d7df63940507057dc0fe20a4cbc) passed four Node model suites and all eight real Chromium journeys in the [Pages workflow](https://github.com/brajesh31-dev/container-query-specimen-room/actions/runs/52635382893) (320,390,768,1440 CSS pixels under both motion settings). [CodeQL](https://github.com/brajesh31-dev/container-query-specimen-room/actions/runs/52635382819) extracted all four tracked JavaScript files and two workflow files and uploaded both analyses. Four displayed security alert lists showed zero open findings at review; this is not a guarantee against all defects. Independent tests of the published model passed 404,310 assertions covering 145,161 independent width pairs, 37,926 capped width pairs and 105 history steps.

A separate deployed-browser session at the same 1,363 CSS-pixel viewport independently changed the two containers. Actual measured flex direction, art/copy widths, spacing and title size matched these observed boundary transitions:

| Room width (px) | Direction | Actual art / copy widths (px) | Gap / title (px) |
|---:|---|---:|---:|
| 200 (opening A) | column | 176 / 176 | 10 / 18 |
| 239 (B after ArrowLeft) | column | 215 / 215 | 10 / 18 |
| 240 (B after ArrowRight) | row | 84 / 122 | 10 / 18 |
| 359 (A) | row | 84 / 241 | 10 / 18 |
| 360 (A after ArrowRight) | row | 120 / 200 | 16 / 23 |
| 361 (B draft) | row | 120 / 201 | 16 / 23 |

Changing A to 360 did not alter B's 240-pixel study layout; Apply saved 360 / 240. Changing B's draft to 361 likewise left A unchanged. Restore returned B to 240, Undo returned the applied opening 200 / 240 pair, and Reset cleared history. No document horizontal overflow or application errors were observed in the deployed session. These are measured CSS pixels and scope-specific native container queries, not physical dimensions.

[Open the deployed specimen bench](https://brajesh31-dev.github.io/container-query-specimen-room/lab.html).
