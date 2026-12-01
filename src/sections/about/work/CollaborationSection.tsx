import { useLayoutEffect, useRef } from 'react';
import { GridPanelSection } from '../../../components/compositions/GridPanelSection';
import { BodyText, EditorialHeading } from '../../../components/primitives/Typography';
import { Reveal } from '../../../motion/Reveal';
import { useInView } from '../../../motion/useInView';
import { collaboration } from '../../../content/about';
import { tf } from '../../../i18n/translate';
import styles from './CollaborationSection.module.css';

/*
 * The three perspectives as three equal circles, each passing through the other two centres
 * (radius = distance between centres): the three meet in an exact curved triangle, filled red.
 * Coordinates in the drawing's own units.
 */
const R = 130;
const H = (R * Math.sqrt(3)) / 2; // height of the triangle of centres
const TOP = { x: 360, y: 230 };
const LEFT = { x: TOP.x - R / 2, y: TOP.y + H };
const RIGHT = { x: TOP.x + R / 2, y: TOP.y + H };
const CENTRES = [TOP, LEFT, RIGHT]; // Design, Product, Engineering
const CENTROID = { x: TOP.x, y: TOP.y + (2 * H) / 3 };
const f = (n: number) => n.toFixed(2);
/* where all three overlap: three arcs, each centred on the opposite circle's centre */
const SHARED = `M ${f(TOP.x)} ${f(TOP.y)} A ${R} ${R} 0 0 1 ${f(RIGHT.x)} ${f(RIGHT.y)} A ${R} ${R} 0 0 1 ${f(LEFT.x)} ${f(LEFT.y)} A ${R} ${R} 0 0 1 ${f(TOP.x)} ${f(TOP.y)} Z`;
/* each name sits outside its circle, joined to it by a short tick */
const GAP = 14;
const TICK = 16;
const LABELS = [
  { anchor: 'middle' as const, x: TOP.x, y: TOP.y - R - GAP - TICK - 30, tick: [TOP.x, TOP.y - R - GAP - TICK, TOP.x, TOP.y - R - GAP] },
  { anchor: 'end' as const, x: LEFT.x - R - GAP - TICK - 8, y: LEFT.y - 4, tick: [LEFT.x - R - GAP - TICK, LEFT.y, LEFT.x - R - GAP, LEFT.y] },
  { anchor: 'start' as const, x: RIGHT.x + R + GAP + TICK + 8, y: RIGHT.y - 4, tick: [RIGHT.x + R + GAP, RIGHT.y, RIGHT.x + R + GAP + TICK, RIGHT.y] },
];

/* the widest a centre line may be and still sit inside the red shape (drawing units) */
const CENTRE_MAX = R * 0.78;

/** Shrinks the centre label when a translation is longer than the red shape allows. */
function useFitCentre() {
  const ref = useRef<SVGTextElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = '';
      const widest = Math.max(...Array.from(el.querySelectorAll('tspan')).map((l) => l.getComputedTextLength()));
      if (widest > CENTRE_MAX) el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * CENTRE_MAX) / widest}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    // the phone copy is hidden on wide screens and can only be measured once it shows
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return ref;
}

function Circles({ withLabels }: { withLabels: boolean }) {
  const { circles, centre } = collaboration;
  const [first, ...rest] = centre.split(' ');
  const centreRef = useFitCentre();
  return (
    <>
      {CENTRES.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={R} pathLength={1} className="collab-ring" style={{ transitionDelay: `${i * 200}ms` }} />
      ))}
      <path d={SHARED} className="collab-shared" />
      <text ref={centreRef} textAnchor="middle" className="collab-centre">
        <tspan x={CENTROID.x} y={CENTROID.y - 6}>
          {first}
        </tspan>
        <tspan x={CENTROID.x} y={CENTROID.y + 13}>
          {rest.join(' ')}
        </tspan>
      </text>
      {withLabels &&
        circles.map((c, i) => (
          <g key={c.role} className="collab-label" style={{ transitionDelay: `${900 + i * 120}ms` }}>
            <line x1={LABELS[i].tick[0]} y1={LABELS[i].tick[1]} x2={LABELS[i].tick[2]} y2={LABELS[i].tick[3]} className="collab-tick" />
            <text textAnchor={LABELS[i].anchor}>
              <tspan x={LABELS[i].x} y={LABELS[i].y} className="collab-role">
                {c.role}
              </tspan>
              <tspan x={LABELS[i].x} y={LABELS[i].y + 22} className="collab-brings">
                {c.brings}
              </tspan>
            </text>
          </g>
        ))}
    </>
  );
}

/**
 * Better work happens together: one short paragraph, the three perspectives as one drawn figure
 * with their shared responsibility at its centre. Wide screens show the
 * names around the figure; phones show the figure on its own with the names as a short list.
 */
export function CollaborationSection() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const { circles, centre } = collaboration;
  const summary = tf('{list}. Where they meet: {centre}.', {
    list: circles.map((c) => `${c.role}: ${c.brings.toLowerCase()}`).join('; '),
    centre: centre.toLowerCase(),
  });
  return (
    <GridPanelSection start={2} span={24} centered id="collaboration" labelledBy="collaboration-heading">
      <div className={styles.stack}>
        <EditorialHeading id="collaboration-heading" text={collaboration.headline} className={styles.heading} />
        <Reveal className={styles.body}>
          {collaboration.body.map((paragraph) => (
            <BodyText key={paragraph} className={styles.paragraph}>
              {paragraph}
            </BodyText>
          ))}
        </Reveal>
        <figure ref={ref} className={styles.figure} data-inview={inView}>
          <svg viewBox="-40 40 800 470" className={`${styles.art} ${styles.artWide}`} role="img" aria-label={summary}>
            <Circles withLabels />
          </svg>
          <svg viewBox="160 95 400 390" className={`${styles.art} ${styles.artNarrow}`} role="img" aria-label={summary}>
            <Circles withLabels={false} />
          </svg>
          <ul className={styles.legend} aria-hidden="true">
            {circles.map((c) => (
              <li key={c.role}>
                <span className={styles.legendRole}>{c.role}</span>
                <span className={styles.legendBrings}>{c.brings}</span>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </GridPanelSection>
  );
}
