import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { GridPanelSection } from '../../../components/compositions/GridPanelSection';
import { BodyText, EditorialHeading } from '../../../components/primitives/Typography';
import { Reveal } from '../../../motion/Reveal';
import { useInView } from '../../../motion/useInView';
import { process } from '../../../content/about';
import styles from './ProcessSection.module.css';

/**
 * How I approach a project: four stages read as one editorial sequence down a fine red line, in
 * a narrow centered column on the paper grid. A switch above the stages shows the process for
 * product work or for brand work, so readers can compare the two. A dashed loop beside the line
 * runs from the last stage back to the first: the order is not fixed.
 */
export function ProcessSection() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [trackId, setTrackId] = useState(process.tracks[0].id);
  const track = process.tracks.find((t) => t.id === trackId) ?? process.tracks[0];
  // the loop's own shape, measured, so a dot can travel along it from the foot back up to 01
  const loopRef = useRef<HTMLSpanElement>(null);
  const [loopPath, setLoopPath] = useState('');
  useEffect(() => {
    const el = loopRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const r = Math.min(w, h / 2);
      setLoopPath(`path("M ${w} ${h} L ${r} ${h} A ${r} ${r} 0 0 1 0.5 ${h - r} L 0.5 ${r} A ${r} ${r} 0 0 1 ${r} 0 L ${w} 0")`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <GridPanelSection start={4} span={20} centered rowsAbove={3} rowsBelow={3} id="process" labelledBy="process-heading">
      <div className={styles.column}>
        <div className={styles.head}>
          <EditorialHeading id="process-heading" text={process.heading} className={styles.heading} />
          <div className={styles.switch} role="group" aria-label={process.switchLabel}>
            {process.tracks.map((t) => (
              <button
                key={t.id}
                type="button"
                className={styles.option}
                aria-pressed={t.id === trackId}
                aria-controls="process-stages"
                onClick={() => setTrackId(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <BodyText key={`intro-${track.id}`} className={`${styles.intro} ${styles.swap}`}>
            {track.intro}
          </BodyText>
        </div>
        <div ref={ref} className={styles.track} data-inview={inView}>
          {/* the stages are not a straight line: a dashed loop runs from the last one back to the first */}
          <span ref={loopRef} className={styles.loop} aria-hidden="true">
            {loopPath && <span className={styles.runner} style={{ '--loop-path': loopPath } as CSSProperties} />}
          </span>
          <ol id="process-stages" key={track.id} className={`${styles.stages} ${styles.swap}`} aria-live="polite">
            {track.stages.map((stage) => (
              <Reveal as="li" key={stage.number} className={styles.stage}>
                <span className={styles.marker} aria-hidden="true" />
                <p className={styles.number}>{stage.number}</p>
                <h3 className={styles.title}>{stage.title}</h3>
                <p className={styles.text}>{stage.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </GridPanelSection>
  );
}
