import { useEffect, useRef, useState } from 'react';
import { Section } from '../../../components/primitives/Section';
import { workImages } from '../../../content/about';
import styles from './ProcessFilm.module.css';
import { t } from '../../../i18n/translate';
import { responsive } from '../../../components/primitives/responsive';

const EVERY = 3600; // ms each step stays
const HOLD = 2; // a step the visitor picks stays this many times longer, then the film carries on

/**
 * The process in practice, as one band on the textured ink: the workshop whiteboard, the paper
 * sketch, planning in Figma, design & development, the shipped screen, then feedback and the next plan, each easing in over the last while the band is on screen.
 * It moves on by itself while on screen; the steps underneath also work as buttons — a picked step
 * stays a little longer, then the film carries on. With reduced motion nothing changes on its own.
 */
export function ProcessFilm() {
  const steps = workImages.process;
  const [index, setIndex] = useState(0);
  const [on, setOn] = useState(false);
  const [picked, setPicked] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const change = () => setReduced(mq.matches);
    mq.addEventListener('change', change);
    return () => mq.removeEventListener('change', change);
  }, []);

  // how long the current step stays: longer for the last one, and for a step the visitor picked
  const duration = EVERY * (index === steps.length - 1 ? 1.6 : 1) * (picked ? HOLD : 1);
  const running = on && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setPicked(false);
      setIndex((i) => (i + 1) % steps.length);
    }, duration);
    return () => window.clearTimeout(id);
  }, [running, index, duration, steps.length]);

  return (
    <Section ref={ref} tone="ink" spacing="none" className={styles.band} aria-label={t("From the whiteboard to the shipped screen")}>
      <div className={styles.stage}>
        {steps.map((s, i) => (
          <figure
            key={s.src}
            className={styles.card}
            data-active={i === index ? 'true' : undefined}
            data-step={i}
            style={{ aspectRatio: s.ratio }}
            aria-hidden={i === index ? undefined : true}
          >
            <img src={s.src} {...responsive(s.src)} alt={s.alt} decoding="async" />
          </figure>
        ))}
      </div>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              className={styles.step}
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setPicked(true);
              }}
            >
              <span className={styles.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
              {s.caption}
              {/* a thin red line fills under the current step until the film moves on */}
              {i === index && running && (
                <span key={`${index}-${picked}`} className={styles.progress} style={{ animationDuration: `${duration}ms` }} aria-hidden="true" />
              )}
            </button>
          </li>
        ))}
      </ol>
    </Section>
  );
}
