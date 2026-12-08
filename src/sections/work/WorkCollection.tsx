import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { useCellSnap } from '../../components/compositions/useCellSnap';
import { GridSection } from '../../components/compositions/GridSection';
import type { Project } from '../../content/projects';
import { WorkCard, type CardSlot } from './WorkCard';
import styles from './WorkCollection.module.css';

/**
 * The editorial rhythm of the Work collection. Projects are laid out band by band, in
 * curated order, and the sequence repeats every six projects:
 *
 *   feature  — one project, almost edge to edge, caption below
 *   pair     — two projects, half the page each: tall left / shorter right, dropped five rows
 *   pause    — one project on a dark band, almost edge to edge: a visual breath
 *   pair     — mirrored: shorter left (dropped) / tall right
 *
 * Every band is its own grid row-group, so cards can never overlap, whatever the count.
 * On the second cycle the feature is mirrored. A pair with a single project left becomes
 * a feature (facing away from the previous one), so the page always ends on a complete
 * composition.
 */
type BandKind = 'feature' | 'pair' | 'pause' | 'pairMirrored';
const RHYTHM: BandKind[] = ['feature', 'pair', 'pause', 'pairMirrored'];

/* Large, image-led tiles (2026-11-27: "bigger impact"): features and pauses run almost edge to
   edge, pairs take half the page each. Captions sit below, so the image keeps the whole width.
   Columns are on the 28-column grid; one column of margin stays at each side. */
const featureSlot = (mirrored: boolean): CardSlot =>
  mirrored ? { col: 2, span: 25, rows: 14, caption: 'below' } : { col: 1, span: 25, rows: 14, caption: 'below' };

const pairSlots: Record<'pair' | 'pairMirrored', [CardSlot, CardSlot]> = {
  pair: [
    { col: 1, span: 13, rows: 16, caption: 'below' },
    { col: 15, span: 12, rows: 12, offset: 5, caption: 'below' },
  ],
  pairMirrored: [
    { col: 1, span: 12, rows: 12, offset: 5, caption: 'below' },
    { col: 14, span: 13, rows: 16, caption: 'below' },
  ],
};

const pauseSlot: CardSlot = { col: 1, span: 26, rows: 14, caption: 'below' };

type Band = { kind: BandKind; projects: Project[]; slots: CardSlot[] };

export function buildBands(projects: Project[]): Band[] {
  const bands: Band[] = [];
  let i = 0;
  let step = 0;
  let lastFeatureMirrored: boolean | null = null;
  while (i < projects.length) {
    const kind = RHYTHM[step % RHYTHM.length];
    const mirrored = Math.floor(step / RHYTHM.length) % 2 === 1;
    const remaining = projects.length - i;
    if ((kind === 'pair' || kind === 'pairMirrored') && remaining >= 2) {
      bands.push({ kind, projects: projects.slice(i, i + 2), slots: pairSlots[kind] });
      i += 2;
    } else if (kind === 'pause') {
      bands.push({ kind, projects: [projects[i]], slots: [pauseSlot] });
      i += 1;
    } else {
      // A planned feature follows the cycle; a pair with one project left becomes a
      // feature facing the opposite way from the previous one, so two never repeat.
      const facing: boolean = kind === 'feature' ? mirrored : !(lastFeatureMirrored ?? mirrored);
      bands.push({ kind: 'feature', projects: [projects[i]], slots: [featureSlot(facing)] });
      lastFeatureMirrored = facing;
      i += 1;
    }
    step += 1;
  }
  return bands;
}

function BandGrid({ band, onDark = false }: { band: Band; onDark?: boolean }) {
  // A band's height rounds up to whole grid cells (captions have their own natural height),
  // so the next band starts on a grid line and its images never cut a square.
  const section = useRef<HTMLElement | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);
  const list = useRef<HTMLUListElement | null>(null);
  useLayoutEffect(() => {
    section.current = wrap.current?.closest<HTMLElement>('[data-tone]') ?? null;
  }, []);
  // the last caption can end at the band's bottom line: keep the minimum gap to it
  useCellSnap(section, wrap, list, { minWidth: 1024, clearance: true });

  return (
    <div ref={wrap}>
      <ul ref={list} className={styles.band} data-kind={band.kind}>
        {band.projects.map((project, j) => (
          <WorkCard key={project.slug} project={project} slot={band.slots[j]} onDark={onDark} />
        ))}
      </ul>
    </div>
  );
}

/**
 * Only the first section is named (by the collection's hidden heading): the later ones continue
 * the same list, so they are not separate landmarks.
 *
 * The collection opens in black, continuing the dark intro: every band up to and including the
 * first pause sits on one dark textured section (captions directly on the texture).
 * After that, light bands run together on the paper grid, and each later pause interrupts them
 * with a dark section.
 */
export function WorkCollection({ projects, label }: { projects: Project[]; label: string }) {
  const bands = buildBands(projects);
  const firstPause = bands.findIndex((band) => band.kind === 'pause');
  const openingEnd = firstPause === -1 ? bands.length : firstPause + 1;
  const opening = bands.slice(0, openingEnd);
  const rest = bands.slice(openingEnd);

  const chunks: ReactNode[] = [];
  let light: Band[] = [];

  if (opening.length) {
    chunks.push(
      <GridSection
        key="opening"
        tone="dark"
        labelledBy="work-collection-title"
        rowsAbove={3}
        rowsBelow={4}
        // left margin: the first feature's caption sits on the right, its image starts on the left
        grids={[{ region: { left: 0, top: 3, width: 3, height: 8 }, hideBelow: 'desktop', fitMargin: true }]}
      >
        {/* the collection's heading, for screen readers: the project titles under it are h3 */}
        <h2 id="work-collection-title" className="visually-hidden">{label}</h2>
        <div className={styles.stack}>
          {opening.map((band, k) => (
            <BandGrid key={k} band={band} onDark />
          ))}
        </div>
      </GridSection>,
    );
  }

  const flushLight = () => {
    if (!light.length) return;
    const group = light;
    chunks.push(
      <GridSection key={`light-${chunks.length}`} rowsAbove={4} rowsBelow={4}>
        <div className={styles.stack}>
          {group.map((band, k) => (
            <BandGrid key={k} band={band} />
          ))}
        </div>
      </GridSection>,
    );
    light = [];
  };

  rest.forEach((band, k) => {
    if (band.kind === 'pause') {
      flushLight();
      chunks.push(
        <GridSection
          key={`pause-${k}`}
          tone="dark"
          rowsAbove={4}
          rowsBelow={4}
          grids={[{ region: { right: 0, top: 3, width: 3, height: 8 }, hideBelow: 'desktop', fitMargin: true }]}
        >
          <BandGrid band={band} onDark />
        </GridSection>,
      );
    } else {
      light.push(band);
    }
  });
  flushLight();

  return <div className={styles.collection}>{chunks}</div>;
}
