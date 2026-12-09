import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { ThumbElement, WorkThumb as Thumb } from '../../content/projects';
import { CaseHeroArt } from '../../components/case/CaseHeroArt';
import styles from './WorkThumb.module.css';
import { responsive } from '../../components/primitives/responsive';
import { useMotionPaused } from '../../motion/motionPause';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

const loadArcticArt = () => import('../../content/cases/art/arctic-arena-hero.svg?raw').then((m) => m.default);

/** True while the element is on screen: the motion only runs where it can be seen. */
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { rootMargin: '80px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

/**
 * A page that scrolls slowly from top to bottom and back, like someone reading it.
 * The travel is measured (frame vs. image height) so every page moves at the same reading pace.
 */
function ScrollingPage({ thumb, on, pace = 1 }: { thumb: Extract<Thumb, { kind: 'page' }>; on: boolean; pace?: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [travel, setTravel] = useState(0);

  const measure = useCallback(() => {
    if (!frame.current || !img.current) return;
    setTravel(Math.max(0, img.current.offsetHeight - frame.current.offsetHeight));
  }, []);

  useEffect(() => {
    const ro = new ResizeObserver(measure);
    if (frame.current) ro.observe(frame.current);
    if (img.current) ro.observe(img.current);
    return () => ro.disconnect();
  }, [measure]);

  // ~60px a second, so pages read at a similar pace: at least 10s a way, at most 40s for very long pages
  // (`pace` speeds it up where a work is only on screen for a few seconds, as in the FROSA film)
  const seconds = Math.min(40, Math.max(10, travel / 60)) / pace;
  // in the FROSA film (any pace other than the Work page's) the scroll starts at once, already
  // past its slow start and moving when the page cuts in; on the Work page it skips most of the
  // hold at the top (the first 8% of the keyframes), so the page starts moving soon after it shows
  const style = { '--travel': `${-travel}px`, '--scroll-time': `${seconds}s`, '--scroll-delay': `${-seconds * (pace !== 1 ? 0.12 : 0.065)}s` } as CSSProperties;

  return (
    <>
    {thumb.elements && <Elements items={thumb.elements} behind />}
    <div className={thumb.device === 'mobile' ? styles.phone : styles.browser}>
      {thumb.device === 'desktop' && thumb.chrome !== false && (
        <div className={styles.chrome} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      <div ref={frame} className={styles.viewport}>
        <img
          ref={img}
          src={thumb.src} {...responsive(thumb.src)}
          alt={thumb.alt}
          width={thumb.width}
          height={thumb.height}
          loading="lazy"
          decoding="async"
          onLoad={measure}
          className={styles.page}
          data-running={on && travel > 0 ? 'true' : undefined}
          style={style}
        />
      </div>
    </div>
    {thumb.elements && <Elements items={thumb.elements} behind={false} />}
    </>
  );
}

/**
 * Counts up every `ms` while on screen (and motion is allowed): used as a React key, it remounts
 * an animation so its intro plays again — the logos loop instead of playing once.
 */
function useLoop(on: boolean, ms: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setN((v) => v + 1), ms);
    return () => window.clearInterval(id);
  }, [on, ms]);
  return n;
}

/** Arctic Arena's key art, replaying its whole intro (glow, mountains, dots, emblem) in a loop. */
function ArcticLoop({ alt, background, on }: { alt: string; background: string; on: boolean }) {
  const n = useLoop(on, 9000);
  return (
    <div className={styles.art}>
      <CaseHeroArt key={n} load={loadArcticArt} ratio="1200 / 594" background={background} label={alt} />
    </div>
  );
}

/** Prefixes an inline SVG's own class and keyframe names, so its <style> can't touch the page. */
function scopeSvg(markup: string, prefix: string) {
  const classes = new Set<string>();
  markup.replace(/class="([^"]+)"/g, (_m, list: string) => {
    list.split(/\s+/).forEach((c) => classes.add(c));
    return '';
  });
  let out = markup.replace(/class="([^"]+)"/g, (_m, list: string) => `class="${list.split(/\s+/).map((c) => prefix + c).join(' ')}"`);
  classes.forEach((c) => {
    out = out.replace(new RegExp(`\\.${c}(?![\\w-])`, 'g'), `.${prefix}${c}`);
  });
  const frames = [...out.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  frames.forEach((k) => {
    out = out.replace(new RegExp(`@keyframes\\s+${k}(?![\\w-])`, 'g'), `@keyframes ${prefix}${k}`);
    out = out.replace(new RegExp(`([:,]\\s*)${k}(?=\\s+[\\d.]+m?s)`, 'g'), `$1${prefix}${k}`);
  });
  return out;
}

/** Multiplies every time (s) inside an SVG's <style> by `k`, so its whole motion runs slower. */
function stretch(markup: string, k: number) {
  if (k === 1) return markup;
  return markup.replace(/<style>([\s\S]*?)<\/style>/, (_m, css: string) =>
    `<style>${css.replace(/(\d*\.?\d+)s\b/g, (_n, v: string) => `${+(parseFloat(v) * k).toFixed(3)}s`)}</style>`,
  );
}

/**
 * A self-animating SVG logo (its own CSS motion), inlined and replayed in a loop: every few
 * seconds it is remounted, so the intro plays again; between replays its idle motion (the
 * Appose rings drifting) keeps running. Inlined rather than an <img>, so the loop works in every
 * browser; its class and keyframe names are scoped so they never reach the page.
 */
function LogoLoop({ src, alt, on, every = 6000, slow = 1 }: { src: string; alt: string; on: boolean; every?: number; /** stretches the logo's own timing */ slow?: number }) {
  const n = useLoop(on, every);
  const [markup, setMarkup] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(src)
      .then((r) => r.text())
      .then((t) => alive && setMarkup(stretch(scopeSvg(t.replace(/<\?xml[^>]*>/, ''), 'wt-logo-'), slow)))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [src, slow]);
  if (!markup) return <img src={src} {...responsive(src)} alt={alt} className={styles.logo} decoding="async" />;
  return <div key={n} role="img" aria-label={alt} className={cx(styles.logo, styles.logoInline)} dangerouslySetInnerHTML={{ __html: markup }} />;
}

/* inline SVG markup per file, fetched once */
const strokeCache = new Map<string, Promise<string>>();
const loadStroke = (src: string) => {
  if (!strokeCache.has(src)) {
    strokeCache.set(
      src,
      fetch(src)
        .then((r) => r.text())
        // every line measures 1, so it can be drawn along its own direction with a dash
        .then((t) => t.replace(/<\?xml[^>]*>/, '').replace(/<path /g, '<path pathLength="1" ')),
    );
  }
  return strokeCache.get(src)!;
};

/**
 * A line graphic (The Lanners' yarn strokes), inlined so each line draws along its own
 * direction, as if traced by hand, instead of being wiped in from one side.
 */
function DrawnStroke({ src, className, style }: { src: string; className: string; style: CSSProperties }) {
  const [markup, setMarkup] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    loadStroke(src)
      .then((m) => alive && setMarkup(m))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [src]);
  return (
    <span aria-hidden="true" className={className} data-motion="draw" style={style} dangerouslySetInnerHTML={markup ? { __html: markup } : undefined} />
  );
}

/** The project's own graphic pieces, drifting around its page (decorative, hidden from readers). */
function Elements({ items, behind }: { items: ThumbElement[]; behind: boolean }) {
  return (
    <>
      {items
        .filter((e) => !!e.behind === behind)
        .map((e) => {
          const className = [styles.element, e.card && styles.elementCard].filter(Boolean).join(' ');
          const style = { left: `${e.x}%`, top: `${e.y}%`, width: `${e.w}%`, '--tilt': `${e.tilt ?? 0}deg`, '--delay': `${e.delay ?? 0}s` } as CSSProperties;
          if (e.motion === 'draw' && e.src.endsWith('.svg')) {
            return <DrawnStroke key={e.src} src={e.src} className={cx(className, styles.drawn)} style={style} />;
          }
          return (
            <img
              key={e.src}
              src={e.src} {...responsive(e.src)}
              // the piece is shown at w% of a thumbnail (at most ~1430px wide): ask for a copy close to
              // that size, so the browser isn't shrinking a large file 3–4× while it moves (which
              // turns small text jagged)
              sizes={`min(${(e.w * 0.9).toFixed(1)}vw, ${Math.round(e.w * 14.3)}px)`}
              alt=""
              aria-hidden="true"
              decoding="async"
              className={className}
              data-motion={e.motion}
              data-behind={e.behind ? 'true' : undefined}
              style={style}
            />
          );
        })}
    </>
  );
}

/**
 * App screens in a window, one after another: each fades in over the last; the screens stay still
 * (the floating card carries the motion).
 */
function ScreenSequence({ thumb, on }: { thumb: Extract<Thumb, { kind: 'screens' }>; on: boolean }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % thumb.frames.length), 4500);
    return () => window.clearInterval(id);
  }, [on, thumb.frames.length]);
  return (
    <>
      <div className={styles.appWindow}>
        {thumb.frames.map((f, i) => (
          <img
            key={f.src}
            src={f.src} {...responsive(f.src)}
            alt={i === 0 ? f.alt : ''}
            aria-hidden={i === 0 ? undefined : true}
            loading="lazy"
            decoding="async"
            className={styles.screen}
            data-active={i === index ? 'true' : undefined}
            style={{ transformOrigin: f.focus } as CSSProperties}
          />
        ))}
      </div>
      {thumb.elements && <Elements items={thumb.elements} behind={false} />}
    </>
  );
}

/** Several logos of one brand, each easing in over the last. */
function LogoSequence({ thumb, on, every = 2600, wide = false }: { thumb: Extract<Thumb, { kind: 'logos' }>; on: boolean; every?: number; wide?: boolean }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!on || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // in the film (wide) each version shows once, the last one staying until the cut; on the
    // Work page they keep taking turns
    const last = thumb.frames.length - 1;
    const id = window.setInterval(() => setIndex((i) => (wide ? Math.min(i + 1, last) : (i + 1) % thumb.frames.length)), every);
    return () => window.clearInterval(id);
  }, [on, thumb.frames.length, every, wide]);
  // in a wide slot each logo sits whole in a box of its own shape, so its overlay can sit on it
  if (wide && thumb.ratio) {
    return (
      <div className={styles.sequence}>
        {thumb.frames.map((f, i) => (
          <div
            key={f.src}
            className={cx(styles.frame, styles.frameBox)}
            data-active={i === index ? 'true' : undefined}
            style={{ '--ratio': thumb.ratio } as CSSProperties}
          >
            <img src={f.src} {...responsive(f.src)} alt={i === 0 ? f.alt : ''} aria-hidden={i === 0 ? undefined : true} decoding="async" />
            {f.overlay && (
              <img
                src={f.overlay.src} {...responsive(f.overlay.src)}
                alt=""
                aria-hidden="true"
                className={styles.overlay}
                style={{ left: `${f.overlay.x}%`, top: `${f.overlay.y}%`, width: `${f.overlay.w}%` }}
              />
            )}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={styles.sequence} data-fit={thumb.fit}>
      {thumb.frames.map((f, i) => (
        <img
          key={f.src}
          src={f.src} {...responsive(f.src)}
          alt={i === 0 ? f.alt : ''}
          aria-hidden={i === 0 ? undefined : true}
          loading={wide ? 'eager' : 'lazy'}
          decoding="async"
          className={styles.frame}
          data-active={i === index ? 'true' : undefined}
        />
      ))}
    </div>
  );
}

/**
 * The live thumbnail of a project in the Work collection: brand work shows its logo in motion,
 * UX work shows its pages scrolling. Everything fills the card's media slot on the project's
 * own colour; nothing moves off screen or with reduced motion.
 */
export function WorkThumb({ thumb, pace, wide = false }: { thumb: Thumb; pace?: number; /** a wide slot (the FROSA film): a scene shows whole, not framed */ wide?: boolean }) {
  const frame = thumb.kind === 'scene' && !wide ? thumb.frame : undefined;
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  // paused (the visitor's switch): the CSS motion freezes where it is and the timed loops stop
  const paused = useMotionPaused();
  const on = visible && !paused;
  return (
    <div
      ref={ref}
      className={styles.thumb}
      style={{ background: thumb.background }}
      data-on={visible ? 'true' : undefined}
      data-paused={paused ? 'true' : undefined}
      data-wide={wide ? 'true' : undefined}
    >
      {/* the content (screens, logos, artwork) stops growing at its size on a 1600px screen
          (--stage-w / --stage-h, set by the card or the film); the colour fills the rest */}
      <div className={styles.stage}>
        {thumb.kind === 'arctic-art' && <ArcticLoop alt={thumb.alt} background={thumb.background} on={on} />}
        {thumb.kind === 'logo' && <LogoLoop src={thumb.src} alt={thumb.alt} on={on} every={wide ? 60000 : 6000} slow={wide ? 1.8 : 1} />}
        {thumb.kind === 'logos' && <LogoSequence thumb={thumb} on={on} every={wide ? 3000 : 2600} wide={wide} />}
        {thumb.kind === 'page' && <ScrollingPage thumb={thumb} on={visible} pace={pace} />}
        {thumb.kind === 'scene' && (
          <img
            src={thumb.src} {...responsive(thumb.src)}
            alt={thumb.alt}
            className={frame ? styles.sceneFramed : styles.scene}
            decoding="async"
            style={
              frame
                ? ({ width: `${(frame.width / frame.w) * 100}%`, left: `${(-frame.x / frame.w) * 100}%` } as CSSProperties)
                : undefined
            }
          />
        )}
        {thumb.kind === 'screens' && <ScreenSequence thumb={thumb} on={on} />}
        {thumb.kind === 'pan' && <img src={thumb.src} {...responsive(thumb.src)} alt={thumb.alt} className={styles.pan} loading="lazy" decoding="async" />}
      </div>
    </div>
  );
}
