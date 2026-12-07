import { useRef, useState, type ReactNode } from 'react';
import type { CaseMedia } from '../../content/cases/types';
import type { CaseDoc } from '../../content/cases/greatPetCare';
import type { OriginalDoc } from '../../content/cases/letsBook';
import { ImageReveal } from '../../motion/ImageReveal';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import { MapViewer } from './GreatPetCareParts';
import styles from './LetsBookCase.module.css';
import tabStyles from '../../components/primitives/Tabs.module.css';
import { t, tf } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

const size = (ratio: string): [number, number] => {
  const [w, h] = ratio.split('/').map((n) => Number(n.trim()));
  return [w, h];
};

const asDoc = (media: CaseMedia): CaseDoc => {
  const [w, h] = size(media.aspectRatio);
  return { id: media.id, title: media.title, src: media.src ?? '', alt: media.alt ?? '', width: w, height: h, caption: '', full: { src: media.src ?? '', width: w, height: h } };
};

const ZoomIcon = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
    <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M12.5 12.5 17 17M8.5 6v5M6 8.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/** Opens a document or screen in Great Pet Care's viewer and returns focus to its opener. */
function useViewer() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
  };
  return { open, setOpen, opener, close };
}

/** The pages of an original document, switched inside the viewer. */
function OriginalViewer({ original, onClose }: { original: OriginalDoc; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const current = original.pages[index];
  const doc = { ...current.doc, title: `${original.title} · ${current.label}` };
  const pages =
    original.pages.length > 1 ? (
      <div className={styles.viewerPages} role="group" aria-label={t("Pages of the original document")}>
        {original.pages.map((p, i) => (
          <button key={p.doc.id} type="button" className={tabStyles.tab} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {p.label}
          </button>
        ))}
      </div>
    ) : undefined;
  return <MapViewer doc={doc} loadingLabel="Loading the original…" onClose={onClose} toolbar={pages} />;
}

/**
 * A board: the English reproduction as the preview, and, when there is one, the original document in
 * Portuguese beside it. The translation helps international readers; the original is the evidence.
 */
export function BoardFrame({ doc, original, tone = 'paper' }: { doc: CaseDoc; original?: OriginalDoc; tone?: 'paper' | 'dark' }) {
  const en = useViewer();
  const orig = useViewer();
  return (
    <figure className={cx(styles.board, tone === 'dark' && styles.boardDark)}>
      <button ref={en.opener} type="button" className={styles.boardOpen} onClick={() => en.setOpen(true)} aria-label={tf('Explore {title}, in English: zoom and move around', { title: doc.title })}>
        <img src={doc.src} alt={doc.alt} width={doc.width} height={doc.height} loading="lazy" decoding="async" />
        <span className={styles.boardLabel} aria-hidden="true">
          <ZoomIcon />
          {t("Explore the board")}
        </span>
      </button>
      {original && (
        <div className={styles.sources}>
          <div className={styles.source}>
            <p className={styles.sourceKind}>{t("Analysis in English")}</p>
            <p className={styles.sourceText}>{t("Reproduced and translated from the original: the comments and analysis only.")}</p>
            <button type="button" className={styles.sourceButton} onClick={() => en.setOpen(true)}>
              <ZoomIcon />{' '}{t("Explore in English")}
            </button>
          </div>
          <div className={styles.source}>
            <p className={styles.sourceKind}>
              {t("Original research document")}{' '}<span className={styles.sourceLang}>{t("PT")}</span>
            </p>
            <p className={styles.sourceText}>
              {original.summary}
              {original.note && ` ${original.note}`}
            </p>
            <button ref={orig.opener} type="button" className={styles.sourceButton} onClick={() => orig.setOpen(true)}>
              <ZoomIcon />{' '}{t("Open the original")}
            </button>
          </div>
        </div>
      )}
      <figcaption className={styles.caption}>{doc.caption}</figcaption>
      {en.open && <MapViewer doc={doc} loadingLabel="Loading the board…" onClose={en.close} />}
      {orig.open && <OriginalViewer original={original!} onClose={orig.close} />}
    </figure>
  );
}

/** A screen or crop that opens larger. */
export function Shot({ media, ratio, label, className, delay = 0 }: { media: CaseMedia; ratio?: string; label?: ReactNode; className?: string; delay?: number }) {
  const v = useViewer();
  return (
    <figure className={cx(styles.shot, className)}>
      {label && <figcaption className={styles.shotLabel}>{label}</figcaption>}
      <ImageReveal delay={delay}>
        <button ref={v.opener} type="button" className={styles.shotButton} style={{ aspectRatio: ratio ?? media.aspectRatio }} onClick={() => v.setOpen(true)} aria-label={`${t('Enlarge')}: ${media.title}`}>
          <img src={media.src} {...responsive(media.src)} alt={media.alt ?? ''} loading="lazy" decoding="async" />
          <span className={styles.shotIcon} aria-hidden="true">
            <ZoomIcon />
          </span>
        </button>
      </ImageReveal>
      {v.open && <MapViewer doc={asDoc(media)} loadingLabel="Loading the screen…" onClose={v.close} />}
    </figure>
  );
}

/** A whole page in a scrolling window, with a button to open it larger. */
export function ScrollPage({ media, ratio, label, start = 0, className }: { media: CaseMedia; ratio: string; label?: ReactNode; start?: number; className?: string }) {
  const v = useViewer();
  return (
    <figure className={cx(styles.scrollPage, className)}>
      {label && <figcaption className={styles.shotLabel}>{label}</figcaption>}
      <CaseScrollShot zoom={false} media={media} ratio={ratio} start={start} />
      <button ref={v.opener} type="button" className={styles.openLarger} onClick={() => v.setOpen(true)}>
        <ZoomIcon />{' '}{t("Open larger")}
      </button>
      {v.open && <MapViewer doc={asDoc(media)} loadingLabel="Loading the screen…" onClose={v.close} />}
    </figure>
  );
}
