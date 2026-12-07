import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType } from 'react';
import { useInView, useReducedMotion } from './useInView';
import styles from './motion.module.css';

/** `*word*` marks an emphasised word (set in `<em>`); `**` (bold markup elsewhere) is ignored. */
const EMPHASIS = /(?<!\*)\*([^*]+)\*(?!\*)/;

/** Renders one space-separated token, wrapping a marked word in <em> and keeping its punctuation outside. */
const renderToken = (token: string) => {
  const match = token.match(EMPHASIS);
  if (!match || match.index === undefined) return token;
  return (
    <>
      {token.slice(0, match.index)}
      <em>{match[1]}</em>
      {token.slice(match.index + match[0].length)}
    </>
  );
};

const renderLine = (line: string) =>
  line.split(' ').map((token, i, all) => (
    <Fragment key={i}>
      {renderToken(token)}
      {i < all.length - 1 ? ' ' : ''}
    </Fragment>
  ));

const plain = (text: string) => text.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '$1');

type TextRevealProps = {
  as?: ElementType;
  /** Plain text. A newline forces a line break (and starts a new masked line); `*word*` sets one word in <em>. */
  text: string;
  className?: string;
  id?: string;
  delay?: number;
};

/**
 * Masked, line-based reveal for large statements.
 * Lines are measured from the real layout, so they follow the font, the width
 * and the breakpoint; they are re-measured when the element's width changes.
 * Screen readers get the whole sentence from a visually hidden copy (an aria-label is ignored on
 * a paragraph, so it can't carry the text).
 * Use it for headlines and statements, not for long body copy.
 */
export function TextReveal({ as: Tag = 'p', text, className, id, delay = 0 }: TextRevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  const reduced = useReducedMotion();
  const [lines, setLines] = useState<string[] | null>(null);
  const width = useRef(0);

  // A new text means new lines.
  useEffect(() => setLines(null), [text]);

  // While `lines` is null the words are rendered individually; group them by row.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced || lines !== null) return;
    const result: string[] = [];
    let top = -Infinity;
    let forceBreak = true;
    const segmentEnds: number[] = [];
    el.querySelectorAll<HTMLSpanElement>('[data-word]').forEach((span) => {
      const word = span.dataset.word ?? '';
      if (forceBreak || span.offsetTop > top + 2) {
        result.push(word);
        top = span.offsetTop;
      } else {
        result[result.length - 1] += ` ${word}`;
      }
      forceBreak = span.dataset.last === 'true';
      if (forceBreak) segmentEnds.push(result.length - 1);
    });
    // No single word alone on the last line of a statement: bring one word down with it.
    for (const end of segmentEnds) {
      if (end < 1 || segmentEnds.includes(end - 1)) continue;
      const last = result[end].split(' ');
      const prev = result[end - 1].split(' ');
      if (last.length === 1 && prev.length >= 3) {
        result[end] = `${prev.pop()} ${result[end]}`;
        result[end - 1] = prev.join(' ');
      }
    }
    setLines(result);
  }, [lines, reduced, ref]);

  // Re-measure when the available width changes (breakpoints, rotation, resizing).
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width);
      if (width.current && next !== width.current) setLines(null);
      width.current = next;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, ref]);

  if (reduced) {
    return (
      <Tag id={id} className={className}>
        {text.split('\n').map((segment, i) => (
          <span key={i} style={{ display: 'block' }}>
            {renderLine(segment)}
          </span>
        ))}
      </Tag>
    );
  }

  const segments = text.split('\n').map((segment) => segment.split(/\s+/).filter(Boolean));

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      // the lines already keep the last word company (see above), so useNoWidows leaves them alone
      data-widows="allow"
      data-inview={inView && lines !== null}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      <span className="visually-hidden">{plain(text).replace(/\n/g, ' ')}</span>
      {lines
        ? lines.map((line, i) => (
            <span key={`${i}-${line}`} className={styles.line} aria-hidden="true">
              <span className={styles.lineInner} style={{ '--i': i } as CSSProperties}>
                {renderLine(line)}
              </span>
            </span>
          ))
        : segments.map((segment, s) => (
            <span key={s} aria-hidden="true" className={styles.measure} style={{ display: 'block' }}>
              {segment.map((word, w) => (
                <span key={w} data-word={word} data-last={w === segment.length - 1 ? 'true' : undefined}>
                  {renderToken(word)}
                  {w < segment.length - 1 ? ' ' : ''}
                </span>
              ))}
            </span>
          ))}
    </Tag>
  );
}
