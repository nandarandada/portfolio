import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useReducedMotion } from '../../motion/useInView';
import type { CaseMedia } from '../../content/cases/types';
import { ZoomMark, useImageViewer } from './CaseMedia';
import styles from './CaseScrollShot.module.css';
import { t } from '../../i18n/translate';
import { responsive } from '../primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

type ScrollShotProps = {
  media: CaseMedia & { width?: number; height?: number };
  /** The visible window's ratio, e.g. '1600 / 1100'. */
  ratio: string;
  /** Show a "scroll inside" hint under the frame. */
  hint?: string;
  className?: string;
  /** Where the window starts, as a share of the page's height (0 = top, the default). It also
   *  rewinds there after reaching the end. */
  start?: number;
  /** A corner button that opens the whole page larger in the viewer (on by default). */
  zoom?: boolean;
};

/**
 * A whole page inside a fixed window that scrolls on its own, independently of the page:
 * wheel, touch and keys scroll the design, never the page behind it (overscroll is contained).
 * While visible it drifts slowly downward and rewinds; it stops as soon as the pointer is over
 * it, it is touched or focused, and it never moves with reduced motion.
 */
export function CaseScrollShot({ media, ratio, hint, className, start = 0, zoom = true }: ScrollShotProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const viewer = useImageViewer(media, () => imgRef.current);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth) setLoaded(true);
  }, []);

  // open at the chosen point of the page, once the image has its height
  const startTop = () => {
    const el = frameRef.current;
    const im = imgRef.current;
    return el && im ? Math.min(el.scrollHeight - el.clientHeight, Math.max(0, im.clientHeight * start)) : 0;
  };
  useEffect(() => {
    const el = frameRef.current;
    if (el && loaded && start > 0) el.scrollTop = startTop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded, start]);

  useEffect(() => {
    const el = frameRef.current;
    if (!el || reduced || !loaded) return;
    let raf = 0;
    let last = 0;
    let pos = el.scrollTop;
    let held = false;
    let waitUntil = performance.now() + 900;
    let rewind = false;
    let resumeTimer = 0;

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      if (held || t < waitUntil) return;
      if (rewind) {
        rewind = false;
        pos = startTop();
        el.scrollTo({ top: pos, behavior: 'smooth' });
        waitUntil = t + 1400;
        return;
      }
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) return;
      pos = Math.min(max, pos + el.clientWidth * 0.06 * dt);
      el.scrollTop = pos;
      if (pos >= max - 0.5) {
        rewind = true;
        waitUntil = t + 1800;
      }
    };
    const run = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const hold = () => {
      held = true;
      rewind = false;
      window.clearTimeout(resumeTimer);
    };
    const release = (delay: number) => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        pos = el.scrollTop;
        held = false;
        waitUntil = performance.now() + 500;
      }, delay);
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') hold();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !el.contains(document.activeElement)) release(400);
    };
    const onTouchEnd = () => release(2500);
    const onFocusOut = () => release(400);

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : stop()), { threshold: 0.25 });
    observer.observe(el);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('wheel', hold, { passive: true });
    el.addEventListener('touchstart', hold, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('focusin', hold);
    el.addEventListener('focusout', onFocusOut);
    return () => {
      stop();
      observer.disconnect();
      window.clearTimeout(resumeTimer);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('wheel', hold);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('focusin', hold);
      el.removeEventListener('focusout', onFocusOut);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, loaded, start]);

  const img = (
    <img
      ref={imgRef}
      className={styles.image}
      src={media.src} {...responsive(media.src)}
      alt={media.alt ?? ''}
      width={media.width}
      height={media.height}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
    />
  );

  return (
    <figure className={cx(styles.figure, className)} data-media-id={media.id}>
      <div className={styles.window}>
      <div
        ref={frameRef}
        className={cx(styles.frame, loaded && styles.loaded)}
        style={{ '--ratio': ratio } as CSSProperties}
        tabIndex={0}
        role="region"
        aria-label={`${media.title}, ${t('scrollable')}`}
      >
        {media.smallSrc ? (
          <picture>
            <source media="(max-width: 899px)" srcSet={media.smallSrc} />
            {img}
          </picture>
        ) : (
          img
        )}
      </div>
      {zoom && media.src && (
        <button ref={viewer.opener} type="button" className={styles.zoomButton} onClick={viewer.open} aria-label={`${t('Open larger')}: ${media.title}`}>
          <ZoomMark />
        </button>
      )}
      </div>
      {viewer.viewer}
      {hint && (
        <figcaption className={styles.hint}>
          <span aria-hidden="true">↕</span> {hint}
        </figcaption>
      )}
    </figure>
  );
}
