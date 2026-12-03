import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from '../../motion/useInView';
import type { CaseMedia } from '../../content/cases/types';
import { Zoomable } from './CaseMedia';
import styles from './CaseMotion.module.css';
import { responsive } from '../primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Calls `onProgress` with how far an element has travelled through the viewport: 0 as its top
 * enters from below, 1 as its bottom leaves at the top. Only runs near the viewport, once per
 * frame, and never with reduced motion.
 */
function useScrollProgress<T extends HTMLElement>(onProgress: (p: number, el: T) => void) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    let near = false;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      cb.current(p, el);
    };
    const schedule = () => {
      if (near && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near) schedule();
    }, { rootMargin: '25% 0px' });
    io.observe(el);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  return ref;
}

/**
 * Moves its content a little against the page as it scrolls by (`amount` px each way), so a phone
 * beside a desktop screen, or a row of screens, feels alive. Text is never wrapped in it.
 */
export function ScrollDrift({ amount = 48, className, children }: { amount?: number; className?: string; children: ReactNode }) {
  const ref = useScrollProgress<HTMLDivElement>((p, el) => {
    el.style.setProperty('--drift', `${((0.5 - p) * 2 * amount).toFixed(1)}px`);
  });
  return (
    <div ref={ref} className={cx(styles.drift, className)}>
      {children}
    </div>
  );
}

/**
 * An edge-to-edge band: one authentic image across the full width of the page, settling from a
 * slight zoom as it passes. Or several images side by side (`media` as a list), each drifting a
 * little differently. Sits directly in a CaseSection, outside the Container.
 */
export function CaseBleed({
  media,
  height = 'clamp(260px, 42vw, 640px)',
  position = 'center',
  caption,
  fit = false,
  className,
}: {
  media: CaseMedia | CaseMedia[];
  height?: string;
  position?: string;
  caption?: string;
  /** Row only: give each image a column in proportion to its own shape, so none is cropped. */
  fit?: boolean;
  className?: string;
}) {
  const items = Array.isArray(media) ? media : [media];
  const ratio = (m: CaseMedia) => {
    const [w, h] = m.aspectRatio.split('/').map(Number);
    return w / h;
  };
  const fitted = fit && items.length > 1;
  const trackStyle = fitted ? ({ height: 'auto', aspectRatio: `${items.reduce((sum, m) => sum + ratio(m), 0).toFixed(4)} / 1` } as CSSProperties) : undefined;
  const ref = useScrollProgress<HTMLElement>((p, el) => {
    el.style.setProperty('--zoom', (1.1 - 0.1 * p).toFixed(4));
    el.style.setProperty('--shift', `${((0.5 - p) * 2).toFixed(4)}`);
  });
  return (
    <figure ref={ref} className={cx(styles.bleed, items.length > 1 && styles.bleedRow, className)} style={{ '--h': height, '--pos': position } as CSSProperties}>
      <div className={styles.bleedTrack} style={trackStyle}>
        {items.map((m, i) => (
          <div key={m.id} className={styles.bleedItem} style={{ '--i': i % 2 ? -1 : 1, ...(fitted ? { flexGrow: ratio(m) } : {}) } as CSSProperties}>
            <img src={m.src} {...responsive(m.src)} alt={m.alt ?? ''} loading="lazy" decoding="async" className={styles.bleedImage} />
          </div>
        ))}
      </div>
      {caption && <figcaption className={styles.bleedCaption}>{caption}</figcaption>}
    </figure>
  );
}

/**
 * Two options of the same size in one frame: drag the handle (or use the arrow keys) to wipe
 * from one to the other. Labels name each side; the slider is a native range input.
 */
export function CaseCompare({
  before,
  after,
  beforeLabel,
  afterLabel,
  label,
  className,
}: {
  before: CaseMedia;
  after: CaseMedia;
  beforeLabel: string;
  afterLabel: string;
  label: string;
  className?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <figure className={cx(styles.compare, className)} style={{ '--ratio': after.aspectRatio, '--pos': `${pos}%` } as CSSProperties}>
      <div className={styles.compareFrame}>
        <img src={after.src} {...responsive(after.src)} alt={after.alt ?? ''} loading="lazy" decoding="async" className={styles.compareImage} />
        <div className={styles.compareTop} aria-hidden={pos < 2}>
          <img src={before.src} {...responsive(before.src)} alt={before.alt ?? ''} loading="lazy" decoding="async" className={styles.compareImage} />
        </div>
        <span className={styles.compareHandle} aria-hidden="true" />
        <span className={cx(styles.compareTag, styles.compareTagLeft)}>{beforeLabel}</span>
        <span className={cx(styles.compareTag, styles.compareTagRight)}>{afterLabel}</span>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className={styles.compareRange}
          aria-label={label}
          aria-valuetext={`${pos}% ${beforeLabel}`}
        />
      </div>
    </figure>
  );
}

/**
 * Several real states of one thing, one at a time: a row of tabs, and the image of the chosen
 * state. Arrow keys move between tabs.
 */
export function CaseSwitch({
  label,
  options,
  className,
}: {
  label: string;
  options: Array<{ name: string; media: CaseMedia; colour?: string }>;
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const move = (to: number) => {
    const n = (to + options.length) % options.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  const current = options[active];
  return (
    <div className={cx(styles.switch, className)}>
      <div role="tablist" aria-label={label} className={styles.switchTabs}>
        {options.map((o, i) => (
          <button
            key={o.name}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={cx(styles.switchTab, i === active && styles.switchTabActive)}
            style={o.colour ? ({ '--tab': o.colour } as CSSProperties) : undefined}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') move(i + 1);
              if (e.key === 'ArrowLeft') move(i - 1);
            }}
          >
            {o.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className={styles.switchPanel} style={{ '--ratio': current.media.aspectRatio } as CSSProperties}>
        <Zoomable key={current.media.id} media={current.media} className={styles.switchZoom}>
          <img src={current.media.src} {...responsive(current.media.src)} alt={current.media.alt ?? ''} decoding="async" className={styles.switchImage} />
        </Zoomable>
      </div>
    </div>
  );
}
