# Container Query Specimen Room

![Original Cleft plate](site/art/cleft.svg)

A fictional editorial specimen issue by Brajesh Kumar, created to demonstrate two genuinely independent native CSS size-query containers in one browser viewport. Three original vector plates provide a quiet paper-object theme; neither physical fabrication nor real products are involved.

## Contents

- [Live issue](https://brajesh31-dev.github.io/container-query-specimen-room/)
- [Native specimen bench](https://brajesh31-dev.github.io/container-query-specimen-room/lab.html)
- [Original archive](https://brajesh31-dev.github.io/container-query-specimen-room/archive.html)
- [Method](https://brajesh31-dev.github.io/container-query-specimen-room/method.html)
- [Model](docs/MODEL.md) · [Testing](docs/TESTING.md) · [Design](docs/DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

## The actual demonstration

A room is an ancestor with container-type inline-size and the name room. Its descendant card is a flex layout. Native @container declarations—not JavaScript state classes—change the flex direction, art width, gap and heading font size. JavaScript assigns a bounded pixel width to each room independently. It separately reads computed CSS and real DOMRects and compares them to an educational model. Both rooms share one window, two matching ancestor names and identical CSS.

The launch pair is Room A 200px and Room B 240px. A is compact (vertical image and copy, widths176px). B is study mode (horizontal art84px, copy122px). Set A to239 then press ArrowRight: at exactly240 A changes to study, while B is unchanged. At359 study still applies; at360 gallery enlarges the art to120px, gap16px and heading23px. The 360 threshold is only reachable when the available stage allows it.

| Mode | Room width | Direction | Art width | Copy width | Gap / title |
|---|---:|---|---:|---:|---:|
| Compact | 160–239 | column | W−24 | W−24 | 10 / 18 |
| Study | 240–359 | row | 84 | W−118 | 10 / 18 |
| Gallery | 360–540 | row | 120 | W−160 | 16 / 23 |

CSS pixel measurements include explicit 12px card padding on each side. The room itself has no padding or border (a nonlayout outline gives visual definition). The actual computed mode is a CSS custom property set by the query, read-only to the receipt. The geometry comparison checks physical art and copy boxes, direction, measured gap, title size and alignment. This is real browser layout, not an animated approximation.

## Workflow

```mermaid
flowchart LR
  A[Native width A] --> D[Draft recipe]
  B[Native width B] --> D
  D --> CSS[Two CSS size-query ancestors]
  CSS --> Read[Computed layout and native rectangles]
  D --> Model[Independent bounded arithmetic]
  Read --> Compare[Per-room comparison]
  Model --> Compare
  D --> Apply[Apply both]
  Apply --> H[Immutable history up to 32]
  H --> Restore[Restore / Undo]
  Restore --> D
```

Native sliders support arrow keys and Home/End; mobile users can tap or drag. The control value represents the normalized requested width. Apply records both widths, Restore discards the unsaved draft, Undo restores the previous applied pair, Reset restores the opening pair and clears history. Stage ResizeObserver recalculates the available cap but never silently changes applied history. The displayed receipt explains the cap and the independent applied record.

## Local runtime and verification

Serve the site directory over static HTTP and open index.html. No package install, CDN, account, data upload, server API or runtime dependency is needed. The developer tests use Node 24. Run npm test for model oracles. To run browser tests, install exact Playwright 1.62.1 without saving a package or lockfile, use an existing Chrome binary in CHROMIUM_PATH, then run npm run test:browser. The Pages workflow performs verified model and browser tests before deployment. CodeQL covers JavaScript/TypeScript and Actions with full JavaScript extraction.

The model tests enumerate all 381 legal widths and 145,161 independent width pairs, checking each room. Explicit threshold and boundary tests, nearest-integer clamping, invalid inputs, and 32-entry apply/undo history are included. The hosted fixture exercises 320,390,768,1440 CSS-pixel viewport widths under reduced and normal motion. Native keyboard and mobile interaction, actual mode properties and spatial coordinates, unchanged neighboring room, responsive cap, applied/history/restored native values, page links/images and missing route are checked.

## Limits

This is a deliberately bounded horizontal writing mode specimen lesson, not a full CSS query interpreter. No style queries, scroll-state queries, block-size containment, nested size-query hierarchy, physical materials, accessibility certification, browser compatibility guarantee or engineering sizing. The page shell uses a normal viewport media query for stacking the main columns; specimens alone respond to their local inline-size query. The small viewport cap may prevent gallery mode. The saved recipe remains explicit if viewport shrinkage limits its current rendered version.

Original assets and text are source-authored for this issue. External references are optional reading, not imported assets. No Framer template is embedded or copied, and no association with any designer, W3C, GitHub or Framer is claimed. No new package publication, license or release is implied.
