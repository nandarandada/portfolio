# Letsbook: development note and evidence map

Case: `/work/lets-book`.

Files:
- Content: `src/content/cases/letsBook.ts`.
- Page: `src/pages/cases/LetsBookCase.tsx`, `LetsBookParts.tsx`, `LetsBookBookingExplorer.tsx` and `LetsBookCase.module.css`.
- Assets: `public/work/lets-book/`. Interface images are cropped from the original PDF boards, interface only, never redrawn or enhanced.
- English-only page (2026-11-25): the three boards (methodology, research, competitive analysis) are reproduced in English as text documents (`*-en.webp`, `*-en-full.webp`), comments and analysis only, without the annotated screens; items boxed on the original benchmark are marked. The generators are in `docs/lets-book-boards/` (run each with Python inside that folder, then render the HTML at 2× in Chrome). Crops that carried Portuguese notes were re-cut to the interface alone. The interface screenshots and the prototype stay in Portuguese, as the product shipped.

## Sources

| File | Actual content |
|---|---|
| `letsbook 1.pdf` | Cart with itemised taxes (Web V1/V2, App V1/V2, app in its old colours), booking flows on web and mobile, guest-allocation modals, payment-failed state |
| `letsbook 2.pdf` | Payment flexibility, room comparison, "Testes A/B – comportamentos" (the rooms test A/B/C with hypothesis and metrics, rate-compatibility scenarios 1–3, the hotels and cart tests marked "não vai ser agora"), colour variant, final desktop and mobile designs |
| `letsbook 3.pdf` | Widget, site search, calendar restrictions (2021). Kept out of the case. |
| `letsbook 4.pdf` | Vouchers, experiences, "sold out" and "price changed" alerts. Kept out of the case. |
| `pesquisa.pdf` | Phase 1 secondary data (10 factors, 4 studies 2012–2020), phase 1 traveller profiles (8, from a stays.net article written for holiday rentals, with Fernanda's opportunity notes), phase 3 questionnaire script |
| `benchs.pdf` | Competitive analysis of Omnibees, SynXis, Hsystem, GuestCentric, NetAffinity and La Torre |
| `melhorias com base em benchs.pdf`, `melhorias.pdf` | The six benchmark-based improvements, before and after; "Hotel mais resumido"; room-card explorations |
| `melhorias front.pdf` | Front-end polish ("Batom"). Not shown. |
| `processo definido para o que entra no produto.pdf` | Fernanda's proposal for deciding what enters the product |
| Figma `svQHNwWv3WRSkgUYnDjL4n` | Page "Let's \| Projeto de reposicionamento": the five phases, transcribed |

The other Figma pages could not be read because of the Starter-plan MCP limit:
- From the same file: Boas práticas clientes, Manage Feature Requests, Imagens das atualizações, Sem internet, O que entra no produto.
- The whole A/B tests file `nvrELMpzzbAIvicBXVklet`.

## Confirmed by Fernanda (2026-11-25)

- **Period and role:** 2019–2021; the dates inside the designs are sample data. Primary designer responsible for the product; not "Lead Designer".
- **Matheus Rothen**, UX manager: design guidance, reviews, discussions of her recommendations, and joint analysis of the experiment results. LinkedIn: https://www.linkedin.com/in/matheus-rothen-708519175/
- **Her own initiatives:** she structured the repositioning project and proposed the methodology. Company-wide adoption is not claimed.
- **Customer Success:** user testing, feedback from existing hotels, requests from new customers, help understanding customer needs, and support for the research.
- **Business rules:** defined by the multidisciplinary team.
- **Research and tests:** the questionnaire was administered (no responses available). The A/B tests ran (no numbers available).
- **Implemented:**
  - The hotel and cart improvements.
  - The six benchmark-based improvements.
  - "Hotel mais resumido".
  - Room cards replacing the table.
  - Rate compatibility.
  - Guest allocation and validation modals.
  - Cart V2 on desktop and mobile.
- **Rooms test:** the implemented version was the fully expanded one.

## Rooms test: winner, then the live version

The rooms test board marks C ("one suggested rate, others behind Ver outras") as "Opção vencedora", and the final desktop designs follow C. Fernanda confirmed (2026-11-25) that, after the test, the fully expanded version was implemented, as in variant B, whose own note reads "As tarifas ficam sempre abertas".

The page shows both:
- C is tagged "Test winner".
- B is tagged "Implemented after the test".

The prototype uses the implemented configuration: rates expanded.

## Interpretations (labelled as such, or kept modest)

- **The research and benchmark boards as phases of the repositioning plan.** This rests on the boards' own phase labels.
- **Benchmark → improvements.** This link is documented: the board is titled "Melhorias com base em benchs", and each improvement matches an item on the Omnibees or Hsystem list.
- **Benchmark questions → the rooms test.** Phrased only as "a related question". No causal link is claimed.

## Prototype

`LetsBookBookingExplorer.tsx` uses only documented rules and values:
- **Rates and conditions:** the five rates drawn for "Luxo | Individual" in variant B, with their own payment and refund conditions and prices. The board applies the same behaviour to every room ("Mesma coisa para os outros quartos"), so every room reuses the list.
- **Rooms:** capacities from the final cards; availability from "Restam 3 quartos!".
- **Messages:** the original Portuguese texts of the compatibility tooltip, the adults modal, the capacity modal and the estimate note.
- **Simplifications:**
  - Capacity counts adults and children separately, per room.
  - The refund date is omitted.
  - The instalment line uses the boards' "em até 8x".

## Open questions

1. **Rooms test (closed 2026-11-26):** the user confirmed that B won the A/B/C test, with more clicks, and went live. The board marks C, so the case shows both: B "Test winner · went live" (confirmed), C "Marked on the board" (documented). No numbers.
2. **Hotels and cart tests:** both are marked "não vai ser agora" on the board. Did they run later? Which tax treatment went live: taxes with their value, or a total with a note?
3. **The repositioning plan:** were phase 2 and the CRO part of phase 4 carried out?
4. **The process proposal:** was any part of it adopted, and by whom?
5. **Remaining Figma pages:** if any of them show releases or results, PDF exports would let the case cite them.

## Editorial refinement (2026-11-25)

- **Reading measure.** Chapter bodies use a Letsbook-only measure (`--lb-read: 38rem`, ~608px); headings keep their fit-content container (≤ 29rem) on the centre axis. Paired texts use `--lb-side: 28rem`. Scoped to `LetsBookCase.module.css`; shared measures are untouched.
- **Hero.** The phone now shows the full-width mobile room card (`hero-mobile-r2.webp`, cropped from letsbook 2.pdf at the “Nossas sugestões para você” block). The earlier crop (`hero-mobile.webp`) cut the screen's right side and is kept on disk, unused. Metadata is a compact four-column row.
- **Original documents.** Each English reproduction now sits beside the original Portuguese document, opened in the Great Pet Care viewer with page buttons (`orig-*.webp`, rendered from benchs.pdf, pesquisa.pdf and the process PDF at sizes that stay legible when zoomed). The benchmark is split into one page per engine; the research into secondary data, profiles and the survey; the process into four pages. The research board's cover illustration is left out. **A colleague's first name is masked in two places** of the process document, as in the English version. `MapViewer` gained an optional `toolbar` prop and can change document while open; its default behaviour is unchanged.
- **Rhythm.** Related chapters share a background: methodology (dark); research + competition (paper); improvements + experiment (dark); rules + pricing (paper); outcomes + credits (dark). Grid blocks were removed from dark sections and the full grid behind the prototype replaced by margin blocks, per the surface rules.
- **Experiment.** Evidence for the variants: A, B and C are drawn on the 2020 test board with their hypotheses and monitored behaviours; the board marks C as the winner (documented); the user confirmed (2026-11-26) that **B won the test, with more clicks**, and went live. The outcome block reads Result / Implemented / On the board / Numbers.
- **Prototype.** Introduction added; the second room starts collapsed at every width (it opens with its Tarifas button, and “Escolher mais quartos” opens every room). Rate rows are slightly tighter.
