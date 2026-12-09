import { GridSection } from '../../components/compositions/GridSection';
import { Surface } from '../../components/primitives/Section';
import { GridBackdrop } from '../../components/primitives/GridBackdrop';
import { BodyText, EditorialHeading } from '../../components/primitives/Typography';
import { ImageReveal } from '../../motion/ImageReveal';
import { Reveal } from '../../motion/Reveal';
import { practiceOverview } from '../../content/home';
import styles from './HomeSections.module.css';
import { responsive } from '../../components/primitives/responsive';

/* Geometry of the circular diagram, in viewBox units (1000 × 580). */
const RING = { cx: 700, cy: 290, r: 200 };
const NODE_R = 82;
/** The four steps of the loop, clockwise from the entry point on the left. */
const LOOP_AT = [
  { x: RING.cx - RING.r, y: RING.cy }, // Build with AI (left, where the way in arrives)
  { x: RING.cx, y: RING.cy - RING.r }, // Test with users (top)
  { x: RING.cx + RING.r, y: RING.cy }, // Release (right)
  { x: RING.cx, y: RING.cy + RING.r }, // Review & adjust (bottom)
];
const ENTRY_AT = [
  { x: 90, y: RING.cy }, // Discover
  { x: 285, y: RING.cy }, // Break it down
];

/** A point on the ring at `deg` (0° = right, clockwise). */
const onRing = (deg: number) => {
  const t = (deg * Math.PI) / 180;
  return { x: RING.cx + RING.r * Math.cos(t), y: RING.cy + RING.r * Math.sin(t) };
};

/** The ring arc from one node to the next, clockwise, stopping short of both circles. */
const arc = (fromDeg: number, toDeg: number) => {
  const gap = (NODE_R / RING.r) * (180 / Math.PI) + 4;
  const a = onRing(fromDeg + gap);
  const b = onRing(toDeg - gap);
  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${RING.r} ${RING.r} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};

/** Breaks a phrase into two lines at the space nearest its middle (short phrases stay whole). */
const split = (phrase: string, max: number) => {
  if (phrase.length <= max || !phrase.includes(' ')) return [phrase];
  const mid = phrase.length / 2;
  let cut = -1;
  for (let i = 0; i < phrase.length; i++) if (phrase[i] === ' ' && (cut < 0 || Math.abs(i - mid) < Math.abs(cut - mid))) cut = i;
  return [phrase.slice(0, cut), phrase.slice(cut + 1)];
};

function NodeText({ x, y, title, text }: { x: number; y: number; title: string; text: string }) {
  // each line is kept short enough to sit inside its circle
  const titles = split(title, 13);
  const subs = split(text, 16);
  const rows = [...titles.map((t) => ({ t, sub: false })), ...subs.map((t) => ({ t, sub: true }))];
  const heights = rows.map((r) => (r.sub ? 18 : 22));
  const total = heights.reduce((a, b) => a + b, 0) + 6;
  let at = y - total / 2 + 15;
  return (
    <text textAnchor="middle" className="cycle-node-text">
      {rows.map((r, i) => {
        const row = (
          <tspan key={`${r.t}-${i}`} x={x} y={at} className={r.sub ? 'cycle-node-sub' : 'cycle-node-title'}>
            {r.t}
          </tspan>
        );
        at += heights[i] + (i === titles.length - 1 ? 6 : 0);
        return row;
      })}
    </text>
  );
}

/**
 * The project cycle, drawn as a loop: Discover and Break it down lead in; Build with AI, Test with
 * users, Release and Review & adjust go round, and the review leads back to building.
 * The drawing is decorative (aria-hidden); the same steps are an ordered list for screen readers,
 * and that list is what phones show, where the drawing would be too small to read.
 */
function ProcessCycle() {
  const { label, steps, loop } = practiceOverview.process;
  const entry = steps.slice(0, 2);
  const ring = steps.slice(2);
  const degs = [180, 270, 0, 90];
  return (
    <figure className={styles.cycle}>
      <figcaption className={styles.cycleLabel}>{label}</figcaption>
      <div className={styles.cycleDrawing} aria-hidden="true">
      {/* a dot travelling round the loop, clockwise from Build (hidden under reduced motion): a
          turning ring under the drawing, so the GPU moves it and the drawing never repaints */}
      <span
        className={styles.cycleOrbit}
        style={{ left: `${((RING.cx - RING.r) / 1000) * 100}%`, top: `${((RING.cy - RING.r) / 580) * 100}%`, width: `${((RING.r * 2) / 1000) * 100}%` }}
      />
      <svg viewBox="0 0 1000 580" className={styles.cycleArt}>
        <defs>
          <marker id="cycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" className="cycle-arrow-head" />
          </marker>
        </defs>
        {/* the way in: Discover → Break it down → Build with AI */}
        <line x1={ENTRY_AT[0].x + NODE_R + 6} y1={RING.cy} x2={ENTRY_AT[1].x - NODE_R - 8} y2={RING.cy} className="cycle-line" markerEnd="url(#cycle-arrow)" />
        <line x1={ENTRY_AT[1].x + NODE_R + 6} y1={RING.cy} x2={LOOP_AT[0].x - NODE_R - 8} y2={RING.cy} className="cycle-line" markerEnd="url(#cycle-arrow)" />
        {/* the loop, clockwise; the last arc (review → build) carries the return label */}
        {degs.map((d, i) => (
          <path key={d} d={arc(d, degs[(i + 1) % 4] + (i === 3 ? 360 : 0))} className={i === 3 ? 'cycle-line cycle-return' : 'cycle-line'} markerEnd="url(#cycle-arrow)" fill="none" />
        ))}
        {/* centre of the loop: the way back round */}
        <text textAnchor="middle" className="cycle-centre">
          <tspan x={RING.cx} y={RING.cy - 4} className="cycle-centre-mark">↻</tspan>
          {split(loop, 8).map((line, i) => (
            <tspan key={line} x={RING.cx} y={RING.cy + 30 + i * 28}>
              {line}
            </tspan>
          ))}
        </text>
        {entry.map((s, i) => (
          <g key={s.title}>
            <circle cx={ENTRY_AT[i].x} cy={ENTRY_AT[i].y} r={NODE_R} className="cycle-node cycle-node-entry" />
            <NodeText x={ENTRY_AT[i].x} y={ENTRY_AT[i].y} title={s.title} text={s.text} />
          </g>
        ))}
        {ring.map((s, i) => (
          <g key={s.title}>
            <circle cx={LOOP_AT[i].x} cy={LOOP_AT[i].y} r={NODE_R} className="cycle-node" />
            <NodeText x={LOOP_AT[i].x} y={LOOP_AT[i].y} title={s.title} text={s.text} />
          </g>
        ))}
      </svg>
      </div>
      <ol className={styles.cycleSteps}>
        {steps.map((step, i) => (
          <li key={step.title} className={styles.cycleStep}>
            <span className={styles.cycleDot} aria-hidden="true">
              {i + 1}
            </span>
            <span className={styles.cycleTitle}>{step.title}</span>
            <span className={styles.cycleText}>{step.text}</span>
          </li>
        ))}
      </ol>
      <p className={styles.cycleLoop}>{loop}</p>
    </figure>
  );
}

/**
 * A short editorial statement beside the large image (Figma: Home practice composition).
 * The disciplines already live in the expertise strip, so this section states the idea instead.
 */
export function PracticeOverview() {
  return (
    <GridSection labelledBy="practice-heading" rowsAbove={1} rowsBelow={3}>
      <div className={styles.overview}>
        {/* below desktop the image leaves the grid: one paper backdrop for text and image */}
        <GridBackdrop below={1024} />
        <Surface className={styles.overviewText} snap>
          <EditorialHeading id="practice-heading" text={practiceOverview.heading} />
          <Reveal delay={200}>
            <BodyText className={styles.overviewBody}>{practiceOverview.body}</BodyText>
          </Reveal>
        </Surface>
        <ImageReveal className={styles.overviewMedia}>
          <div className={`${styles.overviewFrame} ${styles.mosaic}`}>
            {practiceOverview.mosaic.map((photo, i) => (
              <img
                key={photo.src}
                src={photo.src} {...responsive(photo.src)}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className={styles[`mosaic${i}` as 'mosaic0']}
                style={{ objectPosition: photo.focus }}
              />
            ))}
          </div>
        </ImageReveal>
        <Surface className={styles.overviewProcess} snap>
          <Reveal className={styles.processText}>
            <BodyText>{practiceOverview.bodyMore}</BodyText>
          </Reveal>
          <ProcessCycle />
        </Surface>
      </div>
    </GridSection>
  );
}
