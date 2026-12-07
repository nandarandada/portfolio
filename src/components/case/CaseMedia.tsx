import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { originalWidth, responsive } from '../primitives/responsive';
import { MapViewer } from '../../pages/cases/GreatPetCareParts';
import { ImageReveal } from '../../motion/ImageReveal';
import { useReducedMotion } from '../../motion/useInView';
import type { CaseMedia } from '../../content/cases/types';
import styles from './Case.module.css';
import { t } from '../../i18n/translate';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/** '16 / 9' → '16:9' (readable ratio for the placeholder guidance). */
const readableRatio = (ratio: string) => ratio.replace(/\s*\/\s*/, ':');

/**
 * Editorial placeholder for a missing asset: ID, title, what to add, ratio and an
 * art-direction tip, framed in the project's palette. It is only rendered while the media
 * has no `src`, so the guidance disappears as soon as the asset is added.
 */
export function CasePlaceholder({ media, ratio }: { media: CaseMedia; ratio?: string }) {
  const kind = media.type === 'video' ? 'Video' : 'Image';
  return (
    <div className={styles.placeholder} data-id={media.id} style={{ '--ratio': ratio ?? media.aspectRatio } as CSSProperties}>
      <div className={styles.placeholderInner}>
        <p className={styles.placeholderId}>
          <span>{media.id}</span> <span aria-hidden="true">—</span> {media.title}
        </p>
        {media.recommendation && <p className={styles.placeholderText}>{media.recommendation}</p>}
        <p className={styles.placeholderMeta}>
          <span>
            {kind}{' '}{t("· Recommended")}{' '}{readableRatio(media.aspectRatio)}
          </span>
          {media.format && <span>{media.format}</span>}
          {media.tip && <span className={styles.placeholderTip}>{media.tip}</span>}
        </p>
      </div>
    </div>
  );
}

/**
 * Muted, looping screen recording. It plays only while visible, and never on its own when
 * reduced motion is preferred (the viewer gets the poster and the native controls instead).
 * A pause button stays in the corner, so the loop can be stopped without the system setting
 * (WCAG 2.2.2); once paused, it stays paused until played again.
 */
function CaseVideo({ media }: { media: CaseMedia }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [stopped, setStopped] = useState(false);
  const stoppedRef = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stoppedRef.current) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.3 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    const next = !stoppedRef.current;
    stoppedRef.current = next;
    setStopped(next);
    if (next) video.pause();
    else video.play().catch(() => undefined);
  };

  return (
    <>
      <video
        ref={ref}
        className={styles.asset}
        src={media.src}
        poster={media.poster}
        muted
        loop
        playsInline
        preload={reduced ? 'none' : 'metadata'}
        controls={reduced}
        aria-label={media.alt}
      />
      {!reduced && (
        <button type="button" className={styles.videoToggle} onClick={toggle} aria-label={stopped ? t('Play video') : t('Pause video')}>
          <PlayPauseIcon playing={!stopped} />
        </button>
      )}
    </>
  );
}

/** Pause bars while playing, a play triangle while paused. */
export function PlayPauseIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      {playing ? <path d="M4.5 3v10M11.5 3v10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /> : <path d="M5 2.8v10.4L13.2 8z" fill="currentColor" />}
    </svg>
  );
}

type CaseFigureProps = {
  media: CaseMedia;
  /** Crop to a different ratio than the asset's own (layout slot). */
  ratio?: string;
  /** Hide the caption even when the media has one. */
  hideCaption?: boolean;
  /** Reveal delay in ms. */
  delay?: number;
  /** Open with the image reveal (default). Off for the hero, which is on screen at load. */
  reveal?: boolean;
  /** Load first (the hero): no lazy loading, high fetch priority. */
  priority?: boolean;
  /** Click to open the image larger (on by default for screenshots; off for the hero and artwork). */
  zoom?: boolean;
  className?: string;
};

/** The magnifier shown on an image that opens larger. */
export function ZoomMark({ className }: { className?: string }) {
  return (
    <span className={cx(styles.zoomMark, className)} aria-hidden="true">
      <svg viewBox="0 0 20 20" width="16" height="16">
        <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12.5 12.5 17 17M8.5 6v5M6 8.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/**
 * Wraps any image (passed as the child) so a click opens it larger in the viewer, with the
 * magnifier in the corner. For screenshots that are not drawn through CaseFigure.
 */
export function Zoomable({
  media,
  className,
  children,
}: {
  media: { id: string; title?: string; src?: string; alt?: string };
  className?: string;
  children: ReactNode;
}) {
  const title = media.title ?? media.alt ?? 'Image';
  const { opener, open, viewer } = useImageViewer({ ...media, title });
  if (!media.src) return <>{children}</>;
  return (
    <>
      <button ref={opener} type="button" className={cx(styles.zoomable, className)} onClick={open} aria-label={`${t('Open larger')}: ${title}`}>
        {children}
        <ZoomMark />
      </button>
      {viewer}
    </>
  );
}

/**
 * Opens one image in the full-screen viewer (zoom and move around; the same viewer as the
 * design-file maps). Its size is read from the loaded image, so the viewer zooms to real pixels.
 */
export function useImageViewer(media: { id: string; title: string; src?: string; alt?: string }, getImage?: () => HTMLImageElement | null) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const open = () => {
    const img = getImage ? getImage() : opener.current?.querySelector('img');
    // the thumbnail may be a smaller copy (srcset): scale its size up to the original's
    const full = originalWidth(media.src);
    const scale = full && img?.naturalWidth ? full / img.naturalWidth : 1;
    const w = Math.round((img?.naturalWidth || 1600) * scale);
    const h = Math.round((img?.naturalHeight || 1000) * scale);
    setSize({ w, h });
  };
  const viewer =
    size && media.src ? (
      <MapViewer
        doc={{ id: media.id, title: media.title, src: media.src, alt: media.alt ?? '', width: size.w, height: size.h, caption: '', full: { src: media.src, width: size.w, height: size.h } }}
        loadingLabel="Loading the image…"
        onClose={() => {
          setSize(null);
          window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
        }}
      />
    ) : null;
  return { opener, open, viewer };
}

/**
 * One media slot: the asset (image, artwork or video) with its caption, or the editorial
 * placeholder when the asset is still missing. Opens with the Frosa image reveal.
 */
export function CaseFigure({ media, ratio, hideCaption = false, delay = 0, reveal = true, priority = false, zoom, className }: CaseFigureProps) {
  const zoomable = (zoom ?? (!priority && !media.artwork)) && media.type !== 'video' && Boolean(media.src);
  const { opener, open, viewer } = useImageViewer(media);
  const style = {
    '--ratio': ratio ?? media.aspectRatio,
    '--fit': media.objectFit ?? 'cover',
    '--position': media.objectPosition ?? 'center',
  } as CSSProperties;

  const frame = (
    <div className={cx(styles.frame, media.artwork && styles.artwork, media.onLight && styles.onLight, media.blend && styles.blend)} style={style}>
      {media.type === 'video' ? (
        <CaseVideo media={media} />
      ) : (
        <img
          className={styles.asset}
          src={media.src} {...responsive(media.src)}
          alt={media.alt ?? ''}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchpriority: 'high' } : {})}
        />
      )}
    </div>
  );

  if (!media.src) {
    return (
      <figure className={cx(styles.figure, className)} data-media-id={media.id}>
        <CasePlaceholder media={media} ratio={ratio} />
      </figure>
    );
  }

  const content = zoomable ? (
    <button ref={opener} type="button" className={styles.zoomable} onClick={open} aria-label={`${t('Open larger')}: ${media.title}`}>
      {frame}
      <ZoomMark />
    </button>
  ) : (
    frame
  );

  return (
    <figure className={cx(styles.figure, className)} data-media-id={media.id}>
      {reveal ? <ImageReveal delay={delay}>{content}</ImageReveal> : content}
      {media.caption && !hideCaption && <figcaption className={styles.caption}>{media.caption}</figcaption>}
      {viewer}
    </figure>
  );
}

/**
 * A tall full-page screenshot inside a fixed frame, panned from top to bottom as the frame
 * crosses the viewport. With reduced motion the frame is a plain scrollable region instead.
 */
export function CaseScrollScreen({ media, ratio = '3 / 4' }: { media: CaseMedia; ratio?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return;
    if (reduced) {
      img.style.transform = '';
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -vh || rect.top > 2 * vh) return;
      // 0 when the frame's top reaches 85% of the viewport, 1 when its bottom reaches 15%
      const start = vh * 0.85;
      const end = vh * 0.15 - rect.height;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
      const travel = Math.max(0, img.offsetHeight - frame.clientHeight);
      img.style.transform = `translate3d(0, ${(-travel * progress).toFixed(1)}px, 0)`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    img.addEventListener('load', schedule);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(raf);
      img.removeEventListener('load', schedule);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reduced]);

  return (
    <figure className={styles.figure} data-media-id={media.id}>
      <ImageReveal>
        <div
          ref={frameRef}
          className={cx(styles.frame, styles.scrollScreen, reduced && styles.scrollable)}
          style={{ '--ratio': ratio } as CSSProperties}
          tabIndex={reduced ? 0 : undefined}
          role={reduced ? 'region' : undefined}
          aria-label={reduced ? media.title : undefined}
        >
          {media.smallSrc ? (
            <picture>
              <source media="(max-width: 899px)" srcSet={media.smallSrc} />
              <img ref={imgRef} className={styles.scrollImage} src={media.src} {...responsive(media.src)} alt={media.alt ?? ''} loading="lazy" decoding="async" />
            </picture>
          ) : (
            <img ref={imgRef} className={styles.scrollImage} src={media.src} {...responsive(media.src)} alt={media.alt ?? ''} loading="lazy" decoding="async" />
          )}
        </div>
      </ImageReveal>
      {media.caption && <figcaption className={styles.caption}>{media.caption}</figcaption>}
    </figure>
  );
}
