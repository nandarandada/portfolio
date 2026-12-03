import { useRef, useState, type ReactNode } from 'react';
import type { CaseMedia } from '../../content/cases/types';
import { ImageReveal } from '../../motion/ImageReveal';
import { Reveal } from '../../motion/Reveal';
import { MapViewer } from './GreatPetCareParts';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import styles from './GuawCase.module.css';
import { t } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/** '720 / 2000' → [720, 2000]: the case's ratios are the files' own pixel sizes. */
const size = (ratio: string): [number, number] => {
  const [w, h] = ratio.split('/').map((n) => Number(n.trim()));
  return [w, h];
};

/**
 * A screen that opens larger: select it to see it in the same viewer as Great Pet Care's maps
 * (drag, zoom, Esc to close), so small details of the original designs can be read.
 */
export function ZoomFigure({
  media,
  ratio,
  label,
  className,
  delay = 0,
}: {
  media: CaseMedia;
  /** Crop the preview to a different ratio than the file (the viewer always shows it whole). */
  ratio?: string;
  /** Text above the screen, e.g. "Before" or a state name. */
  label?: ReactNode;
  className?: string;
  delay?: number;
}) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const [w, h] = size(media.aspectRatio);
  return (
    <figure className={cx(styles.zoom, className)}>
      {label && <figcaption className={styles.optionLabel}>{label}</figcaption>}
      <ImageReveal delay={delay}>
        <button
          ref={opener}
          type="button"
          className={styles.zoomButton}
          style={{ aspectRatio: ratio ?? media.aspectRatio }}
          onClick={() => setOpen(true)}
          aria-label={`${t('Enlarge')}: ${media.title}`}
        >
          <img src={media.src} {...responsive(media.src)} alt={media.alt ?? ''} loading="lazy" decoding="async" className={styles.zoomImage} />
          <span className={styles.zoomLabel} aria-hidden="true">
            <svg viewBox="0 0 20 20" width="16" height="16">
              <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M12.5 12.5 17 17M8.5 6v5M6 8.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </ImageReveal>
      {open && (
        <MapViewer
          doc={{ id: media.id, title: media.title, src: media.src ?? '', alt: media.alt ?? '', width: w, height: h, caption: '', full: { src: media.src ?? '', width: w, height: h } }}
          loadingLabel="Loading the screen…"
          onClose={() => {
            setOpen(false);
            window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
          }}
        />
      )}
    </figure>
  );
}

/**
 * A before/after pair with its differences listed beside it, so the changes can be read without
 * hunting for them in small screenshots. Both screens open larger.
 */
export function BeforeAfter({
  id,
  heading,
  text,
  differences,
  before,
  after,
  afterTag,
  caption,
  variant = 'phone',
  starts = [0, 0],
}: {
  id: string;
  heading: string;
  text: string;
  differences: string[];
  before: CaseMedia;
  after: CaseMedia;
  /** Shown beside "After", e.g. "Implemented". */
  afterTag?: string;
  caption?: string;
  /** `scroll`: whole pages in scrolling phone windows, each with a button to open it larger. */
  variant?: 'phone' | 'card' | 'scroll';
  /** `scroll` only: where each window starts, as a share of its page's height. */
  starts?: [number, number];
}) {
  return (
    <section className={styles.beforeAfter} aria-labelledby={id}>
      <Reveal className={styles.sideText}>
        <h3 id={id} className={styles.subheading}>
          {heading}
        </h3>
        <p>{text}</p>
        <ol className={styles.differences}>
          {differences.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </Reveal>
      <div className={cx(styles.pairScreens, variant === 'card' && styles.pairCards)}>
        {variant === 'scroll' ? (
          <>
            <ScrollPage media={before} label={t("Before")} start={starts[0]} />
            <ScrollPage
              media={after}
              start={starts[1]}
              label={
                <>
                  {t("After")}{' '}{afterTag && <span className={styles.implementedTag}>{afterTag}</span>}
                </>
              }
            />
          </>
        ) : (
          <>
            <ZoomFigure media={before} label={t("Before")} className={variant === 'phone' ? styles.phoneZoom : styles.cardZoom} />
            <ZoomFigure
              media={after}
              delay={120}
              label={
                <>
                  {t("After")}{' '}{afterTag && <span className={styles.implementedTag}>{afterTag}</span>}
                </>
              }
              className={variant === 'phone' ? styles.phoneZoom : styles.cardZoom}
            />
          </>
        )}
        {caption && <p className={styles.pairCaption}>{caption}</p>}
      </div>
    </section>
  );
}

/** A whole page in a scrolling phone window, with a button that opens it larger in the viewer. */
function ScrollPage({ media, label, start = 0 }: { media: CaseMedia; label: ReactNode; start?: number }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const [w, h] = size(media.aspectRatio);
  return (
    <div className={styles.scrollPage}>
      <p className={styles.optionLabel}>{label}</p>
      <CaseScrollShot zoom={false} media={media} ratio="640 / 1300" start={start} className={styles.phoneScroll} />
      <button ref={opener} type="button" className={styles.openLarger} onClick={() => setOpen(true)} aria-label={`${t('Open larger')}: ${media.title}`}>
        <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12.5 12.5 17 17M8.5 6v5M6 8.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        {t("Open larger")}
      </button>
      {open && (
        <MapViewer
          doc={{ id: media.id, title: media.title, src: media.src ?? '', alt: media.alt ?? '', width: w, height: h, caption: '', full: { src: media.src ?? '', width: w, height: h } }}
          loadingLabel="Loading the page…"
          onClose={() => {
            setOpen(false);
            window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
          }}
        />
      )}
    </div>
  );
}
