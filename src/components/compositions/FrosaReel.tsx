import { useEffect, useRef, useState } from 'react';
import { Wordmark } from '../primitives/Wordmark';
import { SYMBOL_VIEW, symbolPieces } from '../primitives/symbolPieces';
import { workCollection, type Project } from '../../content/projects';
import { isMotionPaused, subscribeMotionPaused } from '../../motion/motionPause';
import { WorkThumb } from '../../sections/work/WorkThumb';
import styles from './FrosaReel.module.css';

/*
 * The FROSA band as a looping film (Home, under the hero):
 *   the wordmark → the letters grow around the O, which moves to the centre and opens until its
 *   inside fills the band → every work, full band, one after another (each moving slowly; a
 *   straight cut between them) → the brand symbol's separate pieces circle in and close into the
 *   symbol → back to the wordmark.
 * Runs only while on screen; with reduced motion the band stays the still wordmark.
 */

/* the wordmark's viewBox, and the O's inner shape (centre, radii, bounds) in it */
const VIEW = { w: 150, h: 26.3021 };
const O = { x: 72.48, y: 13.15, rx: 5.59, ry: 8.65, left: 66.9, top: 4.5, w: 11.17, h: 17.3 };

/* every work with a live thumbnail, logos and pages taking turns, Arctic Arena first. Pages scroll
   with their floating details; logos animate, whole. */
const isLogo = (p: Project) => p.thumb?.kind !== 'page' && p.thumb?.kind !== 'screens';
const WORKS = (() => {
  // Appose Organization's app screens don't read at this size, so it stays out of the film
  const all = workCollection().filter((p) => p.thumb && p.slug !== 'appose-organization');
  const logos = all.filter(isLogo).sort((a, b) => Number(b.slug === 'arctic-arena') - Number(a.slug === 'arctic-arena'));
  const pages = all.filter((p) => !isLogo(p));
  const out: Project[] = [];
  for (let i = 0; i < Math.max(logos.length, pages.length); i++) {
    if (logos[i]) out.push(logos[i]);
    if (pages[i]) out.push(pages[i]);
  }
  return out;
})();
/* how fast each page scrolls in the film (×, against the Work page's reading pace): a little
   faster than on the Work page, slow enough to read what passes */
const PACE_DEFAULT = 1.3;
const PACE: Record<string, number> = {};

/* the wordmark's letters, left to right, with their centres (viewBox units): as the O grows the
   others move apart from it */
const LETTERS = [6, 36, 72.5, 104, 136.7];
const SPREAD = 0.55;

/* timeline, in seconds */
/* seconds each work is on screen: a page long enough to read it moving, a logo to play it once */
const SHOW_PAGE = 9;
const SHOW_LOGO = 6;
const SHOW = WORKS.map((p) => (isLogo(p) ? SHOW_LOGO : SHOW_PAGE));
/* when each work cuts in, from the start of the works */
const STARTS = SHOW.reduce<number[]>((acc, _s, i) => [...acc, i ? acc[i - 1] + SHOW[i - 1] : 0], []);
const PRELOAD = 1.6; // seconds a work is mounted (hidden) before it cuts in
const FADE = 0.45; // seconds the work before stays underneath while the next fades in
const T = (() => {
  const zoom = [1.4, 3.4];
  const works = zoom[1] - 0.2;
  const worksEnd = works + SHOW.reduce((a, b) => a + b, 0);
  const symbol = [worksEnd + 0.3, worksEnd + 3.9];
  const symbolOut = [symbol[1] + 3, symbol[1] + 3.7];
  return {
    zoom, // the O grows, moves to the centre and opens until it fills the band
    screenIn: [zoom[1] - 0.2, zoom[1] + 0.15], // the works take over only as the O fills the band
    works,
    worksEnd,
    screenOut: [worksEnd, worksEnd + 0.6],
    symbol,
    spin: 9, // degrees per second, the symbol turning
    symbolOut,
    back: [symbolOut[0] + 0.4, symbolOut[0] + 1.2],
    loop: symbolOut[1] + 0.9,
  };
})();

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (t: number, [a, b]: number[]) => clamp((t - a) / (b - a));
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const out = (p: number) => 1 - Math.pow(1 - p, 3);

/* where each symbol piece starts: pushed out from the centre and turned back round it */
const SC = { x: SYMBOL_VIEW.w / 2, y: SYMBOL_VIEW.h / 2 };
const START = symbolPieces.map((p, i) => {
  const dx = p.cx - SC.x;
  const dy = p.cy - SC.y;
  const len = Math.hypot(dx, dy) || 1;
  return {
    ux: dx / len,
    uy: dy / len,
    push: 60 + (i % 2) * 40, // slivers start further out than petals
    turn: -(220 + (i % 4) * 45), // degrees still to travel round the centre
    delay: (i % 8) * 0.09,
  };
});

export function FrosaReel() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const slotsRef = useRef('-1|-1|-1');
  const [[active, upcoming, leaving], setSlots] = useState<[number, number, number]>([-1, -1, -1]);
  const symbolRef = useRef<SVGGElement>(null);
  const pieceRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const scene = sceneRef.current;
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const band = scene?.closest('section');
    if (!scene || !wrap || !stage || !band) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // the wordmark's paths run A, S, O, R, F: put them left to right
    const letters = Array.from(stage.querySelectorAll<SVGPathElement>('svg path')).reverse();
    let raf = 0;
    let visible = false;
    let started = 0;
    let elapsed = 0; // time already played, kept while off screen

    const draw = (t: number) => {
      const bandBox = band.getBoundingClientRect();
      const wrapBox = wrap.getBoundingClientRect();
      const ppu = stage.offsetWidth / VIEW.w; // px per wordmark unit, untransformed
      const pad = parseFloat(getComputedStyle(wrap).paddingLeft) || 0;
      const ox = wrapBox.left + pad + O.x * ppu - bandBox.left;
      const oy = wrapBox.top + O.y * ppu - bandBox.top;

      // the O grows and moves to the centre until its inside covers the whole band
      const sEnd = 1.12 * Math.hypot(bandBox.width / 2 / O.rx, bandBox.height / 2 / O.ry) / ppu;
      const z = inOut(range(t, T.zoom));
      const home = t >= T.back[0];
      const scale = home ? 1 : Math.pow(sEnd, z);
      const move = home ? 0 : inOut(clamp(z * 1.6));
      const tx = (bandBox.width / 2 - ox) * move;
      const ty = (bandBox.height / 2 - oy) * move;
      stage.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      const spread = home ? 0 : z * SPREAD;
      letters.forEach((path, i) => path.setAttribute('transform', `translate(${((LETTERS[i] - O.x) * spread).toFixed(3)} 0)`));
      stage.style.opacity = String(home ? out(range(t, T.back)) : 1 - range(t, T.screenIn));

      // the works, full band: a straight cut from one to the next, each playing its thumbnail
      const screen = screenRef.current;
      if (screen) {
        screen.style.opacity = String(range(t, T.screenIn) * (1 - range(t, T.screenOut)));
        const showing = t >= T.screenIn[0] && t < T.screenOut[1];
        screen.style.visibility = showing ? 'visible' : 'hidden';
        // the work on screen, and the next one mounted ahead (hidden) so its motion is already
        // running, and its images loaded, when it cuts in
        const at = t - T.works;
        let k = 0;
        while (k < WORKS.length - 1 && at >= STARTS[k + 1]) k++;
        const live = t >= T.works - PRELOAD && t < T.screenOut[1];
        const next = k + 1 < WORKS.length && STARTS[k + 1] - at < PRELOAD && k + 1 < WORKS.length ? k + 1 : -1;
        // the work before stays underneath for a moment while the new one fades in over it
        const prev = k > 0 && at - STARTS[k] < FADE ? k - 1 : -1;
        const want = live ? `${t < T.works ? -1 : k}|${t < T.works ? 0 : next}|${prev}` : '-1|-1|-1';
        if (want !== slotsRef.current) {
          slotsRef.current = want;
          const [a, b, c] = want.split('|').map(Number);
          setSlots([a, b, c]);
        }
      }

      // the symbol: pieces circle in towards the centre and lock together, then it keeps turning
      const symbol = symbolRef.current;
      if (symbol) {
        const shown = t >= T.symbol[0] - 0.1 && t < T.symbolOut[1];
        symbol.style.visibility = shown ? 'visible' : 'hidden';
        symbol.style.opacity = String(1 - range(t, T.symbolOut));
        const spin = Math.max(0, t - T.symbol[0]) * T.spin;
        symbol.setAttribute('transform', `rotate(${spin.toFixed(2)} ${SC.x} ${SC.y})`);
        const dur = T.symbol[1] - T.symbol[0];
        pieceRefs.current.forEach((piece, i) => {
          if (!piece) return;
          const st = START[i];
          const p = out(clamp((t - T.symbol[0] - st.delay) / (dur - 0.7)));
          const r = st.push * (1 - p);
          const a = st.turn * (1 - p);
          piece.setAttribute(
            'transform',
            `rotate(${a.toFixed(2)} ${SC.x} ${SC.y}) translate(${(st.ux * r).toFixed(2)} ${(st.uy * r).toFixed(2)})`,
          );
          piece.style.opacity = String(clamp(p * 3));
        });
      }
    };

    const frame = (now: number) => {
      const t = ((elapsed + (now - started) / 1000) % T.loop + T.loop) % T.loop;
      draw(t);
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (raf || !visible || document.hidden || isMotionPaused()) return;
      started = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
      elapsed += (performance.now() - started) / 1000;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else pause();
    });
    io.observe(band);
    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener('visibilitychange', onVisibility);
    // the visitor's pause switch (MotionToggle) holds the film on its current frame
    const unsubscribe = subscribeMotionPaused(() => (isMotionPaused() ? pause() : play()));
    draw(0);
    return () => {
      io.disconnect();
      unsubscribe();
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(raf);
      stage.style.transform = '';
      stage.style.opacity = '';
    };
  }, []);

  return (
    <div ref={sceneRef} className={styles.scene} aria-hidden="true">
      <div ref={wrapRef} className={styles.wrap}>
        <div ref={stageRef} className={styles.stage} style={{ transformOrigin: `${(O.x / VIEW.w) * 100}% ${(O.y / VIEW.h) * 100}%` }}>
          <Wordmark className={styles.wordmark} title="" />
        </div>
      </div>
      <div ref={screenRef} className={styles.screen} style={{ visibility: 'hidden' }}>
        {WORKS.map((w, i) =>
          (i === active || i === upcoming || i === leaving) && w.thumb ? (
            // a page keeps the same key, so it is already scrolling when it cuts in; a logo is
            // mounted again when it is shown (its files already loaded), so its intro plays whole,
            // and keeps that key while it fades out, so it leaves as it was (not restarted)
            <div
              key={isLogo(w) && i === upcoming ? `${w.slug}-ahead` : w.slug}
              className={styles.slot}
              data-state={i === active ? 'on' : i === leaving ? 'leaving' : 'ahead'}
            >
              <WorkThumb thumb={w.thumb} pace={PACE[w.slug] ?? PACE_DEFAULT} wide />
            </div>
          ) : null,
        )}
      </div>
      <svg className={styles.symbol} viewBox={`0 0 ${SYMBOL_VIEW.w} ${SYMBOL_VIEW.h}`}>
        <g ref={symbolRef} style={{ visibility: 'hidden' }}>
          {/* the exported paths are upside down against the brand's symbol: flipped vertically */}
          <g transform={`translate(0 ${SYMBOL_VIEW.h}) scale(1 -1)`}>
          {symbolPieces.map((p, i) => (
            <path
              key={i}
              ref={(el) => {
                pieceRefs.current[i] = el;
              }}
              d={p.d}
            />
          ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
