# Frosa — editorial design system

The technical source of truth for Frosa's editorial layout. It describes the implementation that
exists, taken from **Arctic Arena** (`src/pages/cases/ArcticArenaCase.tsx`), the approved reference.
Rules flow from Arctic Arena to the other pages, never the other way round: if a change to a shared
file would alter Arctic Arena, scope it to the page that needs it instead.

Two layers:

- **Global Frosa rules** — layout, grid, text measures, type, rhythm. The same on every case.
- **Case-specific design** — a project's colours, textures, imagery, framing, interactions and
  compositions. Each case keeps its own personality inside the global rules.

Measurements below are rendered values at a 1440px viewport unless noted; mobile is 390px.

---

## 1. Editorial layout principles

1. **Narrow, offset text.** A chapter opens with a label and a serif heading in a 464px column; the
   body copy is a 256px column centred on the page, so it starts *set in* from the heading (104px at
   desktop). This step is the signature of the layout. Body copy is never widened to a conventional
   reading width.
2. **Centred column, left-aligned text.** Columns are centred on the screen; text inside them is
   left-aligned. Centred text is used only for closing statements and approved hero leads (§7).
3. **Whitespace as structure.** Generous section padding and gaps between blocks; nothing fills the
   page edge to edge except deliberate image bands.
4. **The grid is decoration, used selectively.** Square grid blocks sit in the page margins on
   desktop; one paper chapter may carry the full faint grid. Never a continuous overlay.
5. **Images lead, text frames them.** Screens and artwork are larger than the text column and may
   break out of it; captions are small and quiet.

---

## 2. Measurements and responsive rules

### Breakpoints

| Name | Range | Used for |
|---|---|---|
| Large | > 1600px | the large-screen rules (§5 "Large screens"); nothing changes below |
| Desktop | ≥ 1024px | margin grid blocks shown (`hideBelow="desktop"`) |
| Tablet | 600–1023px | 18 grid columns |
| Mobile | ≤ 599px | 10 grid columns, hero title may wrap, grids stack |

### Container

| Token | Value | Source |
|---|---|---|
| `--container` | 1050px (content width; 115px margins at 1280), growing with `--rm` to 1365px above 1600px | `src/styles/tokens.css` |
| `--gutter` | 16px each side | `tokens.css` |
| `.container` | `max-width: calc(var(--container) + 2 * var(--gutter))`, centred, `padding-inline: var(--gutter)` | `components/primitives/Container.module.css` |

### Text columns (case pages)

| Role | Rule | 1440px | 390px |
|---|---|---|---|
| Label + heading column | `.column { width: min(100%, var(--measure-statement)); margin-inline: auto }` — `--measure-statement: 29rem` | 464px, left edge 488 | full container width (358px), left edge 16 |
| Heading line length | `.columnHeading { max-width: 18ch }` | ≈18 characters | same |
| Body column | `.columnBody { justify-self: center; width: 100%; max-width: var(--measure-narrow); margin-top: clamp(24px, 4vw, 64px) }` — `--measure-narrow: 16rem` | 256px, left edge 592 (**104px in**) | 256px, centred, left edge 67 (**51px in**) |
| Hero title block | `.heroColumn { width: fit-content; max-width: 100%; margin-inline: auto }` with `.columnWide` (34rem) | follows the title's width | full width |
| Hero body | `.heroColumn .columnBody { margin-top: clamp(56px, 8vw, 120px) }` | | |

All in `src/components/case/Case.module.css`. The inset is not a separate value: it is the result of a
centred 256px body inside a centred 464px column (`(464 − 256) / 2 = 104`). Keep both widths and the
inset follows at every screen size; on phones it shrinks to whatever the container leaves.

**A case page must not redefine `--measure-narrow` or `--measure-statement`.**

### Narrow-block exceptions (existing classes)

| Class | Width | Use |
|---|---|---|
| `.narrow` | `min(100%, 34rem)` | a block (note, list) centred like the text |
| `.narrow.editorial` | `min(100%, 22rem)` | numbered decisions read top to bottom |
| `.caption` | `max-width: 28rem` | figure captions |
| `.closingText` | `max-width: 36rem` | the centred closing statement |

---

## 3. Typography

| Role | Component / class | Font | Size (desktop → mobile) | Line height |
|---|---|---|---|---|
| Hero title | `DisplayHeading` + `.heroTitle` | Libre Baskerville 700 | `clamp(3rem, 1.4rem + 6.4vw, 6rem)` → 96px / 48px; `nowrap`, wraps ≤ 599px | `--lh-display` 1.25 |
| Hero meta value | `.metaItem dd` | Libre Baskerville 700 | `--fs-statement` 40 → 28px | 1.25 |
| Hero meta label | `.metaItem dt` | General Sans | `--fs-body`, `opacity: var(--opacity-soft)` | 1.65 |
| Chapter heading | `EditorialHeading` (`.editorial`) + `.columnHeading` | Libre Baskerville 700, `text-wrap: balance` | `--fs-statement` `clamp(1.75rem, 1.44rem + 1.33vw, 2.5rem)` → 40px / 28px | 1.25 |
| Section label | `.columnLabel` | General Sans 600 | `--fs-body` → 20px / 18px | `--lh-body` 1.65 |
| Body | `BodyText` (`.body`) | General Sans 400, `text-wrap: pretty` | `--fs-body` `clamp(1.125rem, 1.07rem + 0.22vw, 1.25rem)` → 20px / 18px | `--lh-body` 1.65 (33px / 29.7px) |
| Drop cap | `BodyText dropCap` | Libre Baskerville 700 | `--fs-dropcap` 2.65em, `text-indent: 0.75em` | 1 |
| Step / item title | `.decisionTitle` etc. | Libre Baskerville 700 | `--fs-step` 30 → 24px | `--lh-heading` 1.12 |
| Caption | `.caption` | General Sans | 0.875rem (14px), `opacity: var(--opacity-muted)` | 1.45 |
| Small label / number | various | General Sans 600–700, tracked | `--fs-meta` 13px | |

Rules:
- **Two families only.** Libre Baskerville **Bold, upright**, used sparingly: page headers, main
  section titles, highlights (statements, big quotes, `--fs-step` or larger) and drop caps.
  Everything smaller is General Sans Variable: smaller section, step and item titles are
  **General Sans 600 at `--fs-subtitle`** (24 → 20); column titles General Sans 600 at text size.
  No serif italic, no small serif. The one exception is the foreign word *capricho*.
- Highlights (big quotes, key lines): `caseStyles.highlight` — Libre Baskerville Bold at
  `--fs-statement`, on `--measure-statement` (≈464px), starting at the heading's edge (Figma
  node 215:960).
- Quotes inside text: General Sans italic at the text size, no side bars.
- Similar things share one definition: body `--fs-body`, secondary reading `--fs-reading`, text in
  narrow columns `--fs-small`, captions `--fs-caption`, labels `--fs-meta`. No hard-coded sizes.
- Nothing below 13px (`--fs-meta`), except labels inside diagrams, images and product mock-ups.
- Clients' own fonts appear only in their brand specimens and rebuilt product UI.
- Home, About and Arctic Arena are the references when in doubt.
- **The first paragraph of every chapter opening has a drop cap.** Later paragraphs do not.
- Headings use `text-wrap: balance`; body uses `text-wrap: pretty`.
- The section label is a word or short phrase ("The challenge"), not numbered. Numbers belong to
  content inside a chapter (decisions, steps, versions).

---

## 4. Spacing and alignment

| Token / class | Value | Rendered (1440 / 390) | Use |
|---|---|---|---|
| `.section` | `padding-block: clamp(96px, 12vw, 180px)` | 172.8px / 96px | every `CaseSection` |
| `.hero` | `padding-top: 0` | | key art starts under the header |
| `.heroMedia` | `margin-bottom: clamp(64px, 8vw, 104px)` | | key art → title |
| `.stack` | `gap: clamp(72px, 9vw, 144px)` | 129.6px / 72px | blocks inside a chapter |
| `.stackTight` | `gap: clamp(40px, 5vw, 72px)` | | a note and its figure |
| `.column` | `gap: clamp(20px, 2.4vw, 32px)` | | label → heading → body |
| `.audiences` (lists after the body) | `margin-top: clamp(56px, 7vw, 96px)`, items `gap: clamp(28px, 3vw, 40px)` | | |
| `.bandGap` | `margin-top: clamp(72px, 9vw, 144px)` | | around a wide band |
| Caption | `margin-top: 14px` | | figure → caption |

Alignment: everything in a chapter shares the column's left edge (label, heading, sub-headings,
notes); only the body copy steps in. Wide media is centred on the page.

---

## 5. The grid

### Geometry — one scale on every page

| | Value |
|---|---|
| Columns | **28** desktop up to 1600px, **18** ≤ 1023px, **10** ≤ 599px — `:root { --grid-cols }` in `tokens.css` (Arctic Arena's scale). Above 1600px the grid gains columns (see "Large screens") |
| Cell | `--cell: calc(100cqw / var(--grid-cols))` on every `Section` (`Section.module.css`) — **51.43px at 1440**, 56.9px at 1024, 39px at 390 |
| Line | 1px, drawn with `linear-gradient` (vertical + horizontal) and closed with an inset `box-shadow` on the last row/column |
| Layer | `z-index: 0`, `pointer-events: none`; content above it at `z-index: 1` |

Home, Work, About, Contact and every case use the same cell size. Do not change the column counts or
create per-page or per-project grid sizes (the large-screen steps are global, in `tokens.css`). Site-page compositions are placed in whole cells of this
grid (e.g. Home's overview spans columns 4–11 and 12–25; Work cards start on column 3 and end on 25;
centred panels span 18 cells from column 5), so their outer margins are 3 cells on desktop.

### Line colours

| Strength | Case pages | Site pages |
|---|---|---|
| Strong | `.gridStrong` → `--line: var(--case-line)` (Arctic `#6420A8`) | `--grid-line: var(--color-red)` (#9e1c1c) on dark and light |
| Faint | `.gridFaint` → `color-mix(in srgb, var(--case-line) 14%, white)` | `.paper` → `--color-grid-light` `#f2e8e8` |
| Ink | `.gridInk` → `rgb(0 0 0 / 0.28)` on a coloured surface | |

If a project's line colour is too strong on its background, lower it with the component's
`opacity` prop (0–1). Never change the geometry to soften it.

### Application rules (as on Arctic Arena)

| Where | Treatment | Arctic Arena example |
|---|---|---|
| Hero | one strong block on the right edge, desktop only | `{ right: 0, top: 14, width: 3, height: 15 }` (built into `CaseHero`) |
| Paper (white) chapter | an asymmetric pair of margin blocks: strong + faint on the left, faint + strong on the right, desktop only | Challenge: left `4×12` strong, `4×7` faint below it; right `5×17` faint with `2×9` strong inside |
| Dark chapter opening | at most one strong block beside the opening, desktop only | Explore: left `3×8` strong, 3 cells down |
| One paper chapter per case | the full faint grid (`<CaseSection tone="paper" grid>`), content on `Surface snap` sheets | Behind the experience |
| Full-bleed dark bands, image bands, closings | **no grid** | logo stages, identity, closing |
| Mobile and tablet | margin blocks hidden; only the full faint paper grid remains | |

Placement rules:
- Regions are sized and placed in **whole cells**, anchored to the left or right page edge (`left: 0`
  or `right: 0`), never in pixels.
- Keep blocks beside text, not under it; if a block would reach a busy image or texture, anchor it
  to the section's bottom (`bottom: n`) or shorten it.
- White blocks over a grid snap to whole cells (`Surface snap`), so no square is ever cut.
- No grid on project textures (e.g. Living's cream speckle) or under full-bleed imagery.

### Large screens (above 1600px)

Large desktop, 4K and ultrawide screens keep the proportions and the breathing room of the desktop
composition. They don't zoom the site, and they don't fill the extra space. Remember that CSS width
is not physical resolution: a 4K monitor usually renders at 1920 or 2560 CSS px; 3840 is a 4K screen
at 100%. Up to 1600px nothing below applies: the layout is exactly the desktop one.

Two related systems:

**1. Content scale: bounded, fluid tokens** (`tokens.css`). `--grow` runs from 0 at 1600px to
1280px at 2880px and stops there. Three units follow it:

| Unit | 1600px → 2880px and wider | Used for |
|---|---|---|
| `--r` | 1rem → 1.2rem | type maxima (`--fs-*`), text measures (`--measure-narrow` 256 → 307px; statement and heading measures follow their font size), narrow blocks and captions' widths |
| `--r-soft` | 1rem → 1.1rem | small text: `--fs-ui`, `--fs-small`, `--fs-caption`, `--fs-meta` |
| `--rm` | 1rem → 1.3rem | media and containers: `--container` (1050 → 1365px), case media widths (`calc(70 * var(--rm))` etc.) |

Rules: a size that should grow is written `calc(N * var(--r))` (or `--rm`), never in `vw`, and
always reaches a ceiling. The root font size never changes. Spacing in rem, icons, borders and
product rebuilds (Appose Org explorer, Letsbook demo, UI recreations) keep their real size.
Narrow, centred text columns stay narrow: they grow with their type, never into extra columns.

**2. Adaptive grid: more squares, not bigger squares** (`tokens.css`, `Section.module.css`).
- From 1600px the column count steps up two at a time (30 at 1678px … 40 at 2565px, 50 at 3361px,
  56 at 3772px), so the square stays between 51 and 70px and follows the content scale. The count
  is always even, so the page stays symmetric, and each section divides into whole squares (lines
  meet the edges, intersections align, line weight stays 1px).
- **The composition field.** Compositions (Work bands, Selected Work, Home overview, panels, the
  Home and Contact heroes, Collaborations) are laid out on a centred field of `--field-cols` (28)
  squares: `width: var(--field); margin-inline: auto` for grids, `calc(var(--field-offset) +
  var(--cell) * n)` for offsets. The squares the grid gains sit outside the field, in the margins.
  Up to 1600px the field is the whole width and `--field-offset` is 0.
- **Margin blocks keep their editorial clearance.** A block anchored to the page edge (`left: 0` /
  `right: 0`) keeps its inner edge where the design puts it relative to the field, so its distance
  to the text is the designed one (not the 24px minimum). It grows only outward, into the margin, in
  whole squares, and by at most `--grid-extend` (4) squares: extra space becomes breathing room, it is
  not filled. `fill` lifts the limit only for a block that is the ground of a composition (the Home
  hero's statement box and the Contact card sit on theirs).
- **Case pages.** The faint side grid takes the whole squares between the page edge and the column
  minus `--case-clearance` (24px, growing to 88px), at most 3 + `--grid-extend` squares. Strong
  blocks are limited to it (`fitMargin`).
- **The 24px `--grid-gap` is a technical minimum**, never the intended spacing. Text never sits
  on, crosses or touches a grid line; snapped surfaces keep their padding, and a Work band whose last
  caption would end closer than 24px to its bottom line takes one more row (`useCellSnap`,
  `clearance`).
- **Images never grow past their approved size.** Inside the animated thumbnails (Work, Selected
  Work) and the FROSA film, the screens, logos and artwork stop at their size on a 1600px screen
  (`.stage` in `WorkThumb.module.css`, `--stage-w` / `--stage-h` from the card's span and rows ×
  `--cell-1600`, or 1600 × 694 in the film); the project's colour fills the rest of the frame. In the
  film the Arctic Arena key art is shown whole (fitted to the height, its sides fading into the same
  night). Screen recordings stop at their own width (1280px) and are centred.
- Resizing: content and type change continuously. At each column step the squares, and the images
  placed on them, change by a few percent (at most 6%), because a grid of whole squares can't grow
  continuously and still meet both edges.

Validation (run for any change to these rules): 390, 768, 1024, 1440, 1920, 2560, 3440 (×1440) and
3840px, short and tall viewports, all four languages. Check horizontal overflow, text within 24px of a
visible grid line, cut squares (every region whole squares wide and tall, inside its section), and that
390–1600px is unchanged.

---

## 6. Section and chapter patterns

| Pattern | Component | Notes |
|---|---|---|
| Page | `CaseTheme` | sets `--case-*` from the project theme; the finer 28-column grid |
| Chapter band | `CaseSection tone="base" \| "surface" \| "paper"` (+ `grid`) | `.section` padding; `base` = grained dark, `paper` = white editorial page |
| Content width | `Container` | 1050px + gutters |
| Chapter opening | `CaseIntro` | label, heading, set-in drop-cap body; extra items (audiences, goals) as children |
| Blocks in a chapter | `Container className={caseStyles.stack}` | |
| Hero | `CaseHero`, or a custom hero that keeps `.heroColumn`, `.heroTitle`, `.meta`, `.disciplines` | custom heroes add the right-edge grid block themselves |
| Figure | `CaseFigure`, `CaseScrollScreen` | caption below, 14px gap |
| Decorative grid | `CaseGridLines region={…} strength="strong" \| "faint" \| "ink" hideBelow="desktop"` | |
| Ending | `CaseClosing` (statement + link) or `CaseCredits` | centred statement only here |

---

## 7. Approved exceptions

Different measures are allowed, and expected, for:

- **Hero leads** that follow the title: Pawprint Oxygen's centred lead (headline + 256px body,
  centred), Great Pet Living's lead on the chapter pattern.
- **Paired layouts** where text sits beside an image (decision rows, audiences): text up to 24–28rem.
- **Comparisons and testing blocks** on snapped sheets: heads and findings up to 34rem.
- **Interactive components** (tabs, switchers, explorers, style-guide demos): their own widths; the
  tab row may run past the heading column on one line.
- **Captions, labels and annotations**: `.caption` and smaller.
- **Media widths** are per case (e.g. Living's 880px screen column).

---

## 8. Project-specific identity (what each case owns)

| | Owns | Must not change |
|---|---|---|
| Every case | `--case-base`, `--case-surface`, `--case-accent`, `--case-line`, `--case-art*`; textures; image framing (radius, hairline, shadow); headline colour; interactive components; compositions of screens | the text measures, the set-in body, the grid geometry, section padding, chapter rhythm |
| Arctic Arena | purple/yellow, key-art animation, logo stages, screen navigator | — (reference, locked) |
| Pawprint Oxygen | navy/yellow, centred hero lead, decision rows, tested pairs | |
| Great Pet Living | green/cream, the speckle paper texture, light-blue headlines, tabs, magnifier, layer stack, live style guide | |

---

## 9. Accessibility and responsive requirements

- No horizontal scrolling at 320, 390, 768, 1024 and 1440px.
- Body text never below `--fs-body` (18px on phones); line height 1.65.
- Decorative grid regions are `aria-hidden` and ignore the pointer.
- Every motion respects `prefers-reduced-motion` (reveals, grid draw-in, scroll screens, carousels).
- Interactive pieces are reachable by keyboard with a visible focus style.
- Images have alt text; faces of people in third-party photos are blurred when rights are unclear.

---

## 10. Implementation examples

A chapter on white paper with Arctic's margin pair:

```tsx
<CaseSection tone="paper" labelledBy="xx-challenge">
  <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 12 }} hideBelow="desktop" />
  <CaseGridLines region={{ left: 0, top: 12, width: 4, height: 7 }} strength="faint" hideBelow="desktop" />
  <CaseGridLines region={{ right: 0, top: 2, width: 5, height: 17 }} strength="faint" hideBelow="desktop" />
  <CaseGridLines region={{ right: 0, top: 5, width: 2, height: 9 }} hideBelow="desktop" />
  <Container>
    <CaseIntro id="xx-challenge" label="The challenge" heading="…" body={['…', '…']}>
      <CaseAudiences items={audiences} />
    </CaseIntro>
  </Container>
</CaseSection>
```

A dark chapter with one block and stacked content:

```tsx
<CaseSection tone="base" labelledBy="xx-explore">
  <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
  <Container className={caseStyles.stack}>
    <CaseIntro id="xx-explore" label="…" heading="…" body={['…']} />
    {/* screens, comparisons, components */}
  </Container>
</CaseSection>
```

A line that is too strong on its background (Great Pet Living, blue on green):

```tsx
<CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} opacity={0.45} hideBelow="desktop" />
```

The full faint grid with snapped sheets:

```tsx
<CaseSection tone="paper" grid labelledBy="xx-testing">
  <Container className={caseStyles.stack}>
    <Surface snap className={caseStyles.paperSheet}>…</Surface>
  </Container>
</CaseSection>
```

### Checklist for a new case (e.g. The Lanners)

1. A theme in `src/content/cases/<case>.ts` (`CaseTheme`); nothing else global.
2. Every chapter opening is `CaseIntro`; no local copies of the label/heading/body pattern.
3. No overrides of `--measure-*`, `--grid-cols`, `.section` padding or `.stack` gaps.
4. Grid: hero block, one asymmetric pair on a paper chapter, at most one block per dark opening,
   optionally one full faint grid with snapped sheets. Nothing on textures or image bands.
5. Verify at 320 / 390 / 768 / 1024 / 1440, with reduced motion, keyboard and no console errors.
