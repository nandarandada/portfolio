import { useCallback, useEffect, useId, useRef, useState, type ReactNode, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';
import type { CaseDoc, DocLegend, IaItem, IaPage, IaState, IaTask } from '../../content/cases/greatPetCare';
import styles from './GreatPetCareParts.module.css';
import tabStyles from '../../components/primitives/Tabs.module.css';
import { t, tf } from '../../i18n/translate';

/** A note colour as legend text: a deeper step of the same hue, so light notes (orange, grey) still read at 4.5:1. */
const readable = (color: string) => `color-mix(in srgb, ${color} 68%, black)`;

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/** A map's legend, drawn with the document's own marks and colours. */
export function DocLegendList({ legend, note }: { legend: DocLegend[]; note?: string }) {
  return (
    <div className={styles.legendBlock}>
      <ul className={styles.docLegend} aria-label={t("Legend")}>
        {legend.map((entry) => (
          <li key={entry.label} className={styles.legendEntry}>
            {entry.mark !== 'text' && (
              <span aria-hidden="true" className={cx(styles.mark, styles[`mark_${entry.mark}`])} style={entry.color ? { color: entry.color } : undefined} />
            )}
            <span style={entry.mark === 'text' && entry.color ? { color: readable(entry.color), fontWeight: 700 } : undefined}>{entry.label}</span>
          </li>
        ))}
      </ul>
      {note && <span className={styles.legendNote}>{note}</span>}
    </div>
  );
}

/**
 * A document from the design file (a sitemap, a screen map, the annotated screens), shown whole,
 * with its legend. Opening it shows the larger render in a viewer on top of the page, so the page
 * keeps its place.
 */
export function DocFrame({ doc, tone = 'light' }: { doc: CaseDoc; tone?: 'light' | 'dark' }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <figure className={cx(styles.doc, tone === 'dark' && styles.docDark)}>
      <button ref={opener} type="button" className={styles.docOpen} onClick={() => setOpen(true)} aria-label={tf('Explore {title}: zoom and move around', { title: doc.title })}>
        <img src={doc.src} alt={doc.alt} width={doc.width} height={doc.height} loading="lazy" decoding="async" />
        <span className={styles.docOpenLabel} aria-hidden="true">
          <svg viewBox="0 0 20 20" width="16" height="16">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M12.5 12.5 17 17M8.5 6v5M6 8.5h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {t("Explore the map")}
        </span>
      </button>
      <figcaption className={styles.docCaption}>
        <span className={styles.docCaptionText}>{doc.caption}</span>
        {doc.legend && <DocLegendList legend={doc.legend} note={doc.legendNote} />}
      </figcaption>
      {open && (
        <MapViewer
          doc={doc}
          onClose={() => {
            setOpen(false);
            window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
          }}
        />
      )}
    </figure>
  );
}

type Pan = { s: number; x: number; y: number };

/**
 * A full-screen viewer for one document: drag to move, pinch or Ctrl/⌘ + scroll to zoom (plain
 * scrolling moves), double-click to zoom in, buttons and keys (+ − 0, arrows) too. Closing it
 * returns focus to the page where it was. Also used by the Guaw case to enlarge its screens.
 */
export function MapViewer({
  doc,
  onClose,
  loadingLabel = 'Loading the map…',
  toolbar,
}: {
  doc: CaseDoc;
  onClose: () => void;
  loadingLabel?: string;
  /** Optional controls shown under the title (e.g. a document's pages); the doc may change while open. */
  toolbar?: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [pan, setPan] = useState<Pan>({ s: 1, x: 0, y: 0 });
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const loaded = loadedSrc === doc.full.src;
  const fit = useRef(1);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ d: number; s: number } | null>(null);
  const { width: W, height: H } = doc.full;
  const titleId = useId();

  const clamp = useCallback(
    (p: Pan): Pan => {
      const el = stage.current;
      if (!el) return p;
      const sw = el.clientWidth;
      const sh = el.clientHeight;
      const s = Math.min(Math.max(p.s, fit.current), Math.max(fit.current * 6, 1.5));
      const w = W * s;
      const h = H * s;
      const x = w <= sw ? (sw - w) / 2 : Math.min(0, Math.max(sw - w, p.x));
      const y = h <= sh ? (sh - h) / 2 : Math.min(0, Math.max(sh - h, p.y));
      return { s, x, y };
    },
    [W, H],
  );

  const reset = useCallback(() => {
    const el = stage.current;
    if (!el) return;
    fit.current = Math.min(el.clientWidth / W, el.clientHeight / H);
    setPan(clamp({ s: fit.current, x: 0, y: 0 }));
  }, [W, H, clamp]);

  const zoomAt = useCallback(
    (factor: number, cx?: number, cy?: number) =>
      setPan((p) => {
        const el = stage.current;
        const px = cx ?? (el ? el.clientWidth / 2 : 0);
        const py = cy ?? (el ? el.clientHeight / 2 : 0);
        const next = clamp({ ...p, s: p.s * factor });
        const k = next.s / p.s;
        return clamp({ s: next.s, x: px - (px - p.x) * k, y: py - (py - p.y) * k });
      }),
    [clamp],
  );

  const resetRef = useRef(reset);
  resetRef.current = reset;

  // open once; the document inside may change (pages), which only refits it
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    stage.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    const onResize = () => resetRef.current();
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      root.style.overflow = before;
    };
  }, []);

  useEffect(() => {
    reset();
  }, [reset]);

  // wheel: Ctrl/⌘ (and trackpad pinch) zooms around the pointer; plain scrolling moves the map
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top);
      else setPan((p) => clamp({ ...p, x: p.x - e.deltaX, y: p.y - e.deltaY }));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAt, clamp]);

  const local = (e: { clientX: number; clientY: number }) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: ReactPointerEvent) => {
    stage.current?.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, local(e));
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), s: pan.s };
    }
  };
  const onMove = (e: ReactPointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const now = local(e);
    pointers.current.set(e.pointerId, now);
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      setPan((p) => {
        const target = clamp({ ...p, s: (pinch.current!.s * d) / pinch.current!.d });
        const k = target.s / p.s;
        return clamp({ s: target.s, x: mx - (mx - p.x) * k, y: my - (my - p.y) * k });
      });
    } else if (pointers.current.size === 1) {
      setPan((p) => clamp({ ...p, x: p.x + now.x - prev.x, y: p.y + now.y - prev.y }));
    }
  };
  const onUp = (e: ReactPointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
  };

  const onKey = (e: ReactKeyboardEvent) => {
    const step = 80;
    const k = e.key;
    if (k === '+' || k === '=') zoomAt(1.4);
    else if (k === '-' || k === '_') zoomAt(1 / 1.4);
    else if (k === '0') reset();
    else if (k === 'ArrowLeft') setPan((p) => clamp({ ...p, x: p.x + step }));
    else if (k === 'ArrowRight') setPan((p) => clamp({ ...p, x: p.x - step }));
    else if (k === 'ArrowUp') setPan((p) => clamp({ ...p, y: p.y + step }));
    else if (k === 'ArrowDown') setPan((p) => clamp({ ...p, y: p.y - step }));
    else return;
    e.preventDefault();
  };

  const percent = Math.round((pan.s / (fit.current || 1)) * 100);

  return (
    <dialog ref={dialog} className={styles.viewer} aria-labelledby={titleId} onClose={onClose} onCancel={onClose}>
      <div className={styles.viewerBar}>
        <div className={styles.viewerTitle}>
          <p id={titleId}>{doc.title}</p>
          {doc.legend && <DocLegendList legend={doc.legend} note={doc.legendNote} />}
          {toolbar}
        </div>
        <div className={styles.viewerTools}>
          <button type="button" onClick={() => zoomAt(1 / 1.4)} aria-label={t("Zoom out")}>
            −
          </button>
          <span className={styles.zoomValue} aria-live="polite">
            {percent}%
          </span>
          <button type="button" onClick={() => zoomAt(1.4)} aria-label={t("Zoom in")}>
            +
          </button>
          <button type="button" onClick={reset} className={styles.fitButton}>
            {t("Fit")}
          </button>
          <button type="button" onClick={() => dialog.current?.close()} className={styles.closeButton} aria-label={t("Close the viewer")}>
            ✕
          </button>
        </div>
      </div>
      <div
        ref={stage}
        className={styles.stage}
        tabIndex={0}
        role="application"
        aria-label={tf('{title}. Drag or use the arrow keys to move; plus and minus to zoom; 0 to fit.', { title: doc.title })}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDoubleClick={(e) => {
          const p = local(e);
          zoomAt(2, p.x, p.y);
        }}
        onKeyDown={onKey}
      >
        <img
          key={doc.full.src}
          src={doc.full.src}
          alt={doc.alt}
          width={W}
          height={H}
          draggable={false}
          onLoad={() => setLoadedSrc(doc.full.src)}
          style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${pan.s})`, opacity: loaded ? 1 : 0 }}
        />
        {!loaded && (
          <p className={styles.loading} role="status">
            {t(loadingLabel)}
          </p>
        )}
      </div>
      <p className={styles.viewerHint}>{t("Drag to move · pinch, double-click or Ctrl/⌘ + scroll to zoom · Esc to close")}</p>
    </dialog>
  );
}

type View = 'before' | 'after';

/** Shown in this view? "Added" and "moved here" only exist after; removed things fade after. */
const shows = (state: IaState | undefined, view: View) => view === 'after' || (state !== 'added' && state !== 'moved');
const live = (state: IaState | undefined, view: View) => shows(state, view) && !(view === 'after' && state === 'removed');

/** Where a task starts, in one view: each live link or page that leads to it, with its place. */
function entries(areas: IaPage[], task: IaTask, view: View) {
  const out: string[] = [];
  const walk = (page: IaPage, parentLive: boolean, path: string[]) => {
    const pageLive = parentLive && live(page.state, view);
    if (!shows(page.state, view)) return;
    const here = [...path, page.label];
    if (page.task === task && pageLive) out.push(here.join(' › '));
    page.items?.forEach((item) => {
      if (item.task === task && pageLive && live(item.state, view)) out.push([...here, item.label].join(' › '));
    });
    page.pages?.forEach((child) => walk(child, pageLive, here));
  };
  areas.forEach((area) => walk(area, true, []));
  return out;
}

type ExplorerContent = {
  label: string;
  before: string;
  after: string;
  summary: Array<{ state: IaState; title: string; text: string }>;
  linksLabel: string;
  pagesLabel: string;
  reachedLabel: string;
  tasksLabel: string;
  tasks: Array<{ id: IaTask; label: string }>;
  legend: { removed: string; added: string; moved: string };
  note: string;
  areas: IaPage[];
  tabs: { label: string; before: string[]; after: string[]; beforeNote: string; afterNote: string };
};

/**
 * The app's structure before and after, transcribed from the two sitemaps in the design file.
 * It opens on the proposal with every change marked, and a summary of those changes above the
 * map, so it reads without interaction. A toggle shows Pawprint as it was; following a task
 * lights every link and page it starts from, in that version.
 */
export function StructureExplorer({ content }: { content: ExplorerContent }) {
  const [view, setView] = useState<View>('after');
  const [task, setTask] = useState<IaTask | null>(null);
  const id = useId();
  const current = content.tasks.find((t) => t.id === task);
  const starts = current ? entries(content.areas, current.id, view) : [];
  const other = current ? entries(content.areas, current.id, view === 'after' ? 'before' : 'after').length : 0;

  const stateClass = (state: IaState | undefined) =>
    view === 'after' && state ? cx(state === 'removed' && styles.removed, state === 'added' && styles.added, state === 'moved' && styles.moved) : undefined;
  const lit = (t: IaTask | undefined, state: IaState | undefined, parentLive: boolean) => task !== null && t === task && parentLive && live(state, view);

  const renderItems = (items: IaItem[] | undefined, parentLive: boolean, label?: string) =>
    items && items.some((item) => shows(item.state, view)) ? (
      <div className={styles.group}>
        {label && <p className={styles.groupLabel}>{label}</p>}
        <ul className={styles.items}>
          {items
            .filter((item) => shows(item.state, view))
            .map((item) => (
              <li key={item.label} className={cx(styles.item, stateClass(item.state), lit(item.task, item.state, parentLive) && styles.lit)}>
                {item.label}
              </li>
            ))}
        </ul>
      </div>
    ) : null;

  const renderPages = (pages: IaPage[] | undefined, parentLive: boolean, label?: string) =>
    pages && pages.some((page) => shows(page.state, view)) ? (
      <div className={styles.group}>
        {label && <p className={styles.groupLabel}>{label}</p>}
        <ul className={styles.pages}>
          {pages
            .filter((page) => shows(page.state, view))
            .map((page) => {
              const pageLive = parentLive && live(page.state, view);
              return (
                <li key={page.label} className={cx(styles.page, stateClass(page.state), lit(page.task, page.state, parentLive) && styles.pageLit)}>
                  <span className={styles.pageName}>{page.label}</span>
                  {renderItems(page.items, pageLive)}
                </li>
              );
            })}
        </ul>
      </div>
    ) : null;

  return (
    <div className={styles.explorer}>
      <ul className={styles.summary} aria-label={t("What changed")}>
        {content.summary.map((entry) => (
          <li key={entry.title} className={styles.summaryItem}>
            <p className={cx(styles.summaryTitle, styles[`sum_${entry.state}`])}>{entry.title}</p>
            <p>{entry.text}</p>
          </li>
        ))}
      </ul>

      <div className={styles.controls}>
        <div role="group" aria-label={content.label} className={styles.toggle}>
          {(['before', 'after'] as const).map((v) => (
            <button key={v} type="button" className={tabStyles.tab} aria-pressed={view === v} onClick={() => setView(v)}>
              {v === 'before' ? content.before : content.after}
            </button>
          ))}
        </div>
        <div className={styles.tasks}>
          <span className={styles.controlLabel} id={`${id}-tasks`}>
            {content.tasksLabel}
          </span>
          <div role="group" aria-labelledby={`${id}-tasks`} className={styles.taskChips}>
            {content.tasks.map((t) => (
              <button key={t.id} type="button" className={tabStyles.tab} aria-pressed={task === t.id} onClick={() => setTask(task === t.id ? null : t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.reached} aria-live="polite">
        {current ? (
          <>
            <p className={styles.reachedHead}>
              <strong>{current.label}</strong> · {content.reachedLabel} {starts.length} {starts.length === 1 ? 'place' : 'places'}{' '}{t("in")}{' '}
              {view === 'before' ? 'Pawprint' : t('the new structure')}
              <span className={styles.reachedOther}>
                {' '}
                ({other}{' '}{t("in")}{' '}{view === 'before' ? 'the new structure' : 'Pawprint'})
              </span>
            </p>
            <ul className={styles.reachedList}>
              {starts.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className={styles.reachedHint}>{t("Choose a task to light every link and page it starts from.")}</p>
        )}
      </div>

      <div className={styles.tabbar}>
        <span className={styles.controlLabel}>{content.tabs.label}</span>
        <ol className={styles.tabs} key={view}>
          {(view === 'before' ? content.tabs.before : content.tabs.after).map((tab) => (
            <li key={tab}>{tab}</li>
          ))}
        </ol>
        <span className={styles.tabNote}>{view === 'before' ? content.tabs.beforeNote : content.tabs.afterNote}</span>
      </div>

      <ul className={styles.areas} key={`areas-${view}`}>
        {content.areas
          .filter((area) => shows(area.state, view))
          .map((area) => {
            const areaLive = live(area.state, view);
            const both = Boolean(area.items?.length && area.pages?.length);
            return (
              <li key={area.label} className={cx(styles.area, area.pages && area.pages.length > 4 && styles.areaWide, stateClass(area.state))}>
                {/* h3: the map sits directly under the section's h2 */}
                <h3 className={styles.areaName}>
                  {area.label}
                  {view === 'after' && area.state && area.state !== 'kept' && <span className={styles.badge}>{content.legend[area.state]}</span>}
                </h3>
                {renderItems(area.items, areaLive, both ? content.linksLabel : undefined)}
                {renderPages(area.pages, areaLive, both ? content.pagesLabel : undefined)}
              </li>
            );
          })}
      </ul>

      <div className={styles.foot}>
        {view === 'after' && (
          <ul className={styles.legend} aria-label={t("Legend")}>
            <li className={styles.removed}>{content.legend.removed}</li>
            <li className={styles.added}>{content.legend.added}</li>
            <li className={styles.moved}>{content.legend.moved}</li>
          </ul>
        )}
        <p className={styles.note}>{content.note}</p>
      </div>
    </div>
  );
}
