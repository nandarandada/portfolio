import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../primitives/Section';
import { Container } from '../primitives/Container';
import { EditorialHeading } from '../primitives/Typography';
import { useInView } from '../../motion/useInView';
import type { Collaboration } from './CollaborationsGrid';
import styles from './CollaborationsReel.module.css';
import { responsive } from '../primitives/responsive';

function Card({ item, index, copy = false }: { item: Collaboration; index: number; copy?: boolean }) {
  const src = item.mark ?? item.logo.src;
  const body: ReactNode = (
    <>
      <div className={styles.logo}>
        {src ? <img src={src} {...responsive(src)} alt="" loading="lazy" decoding="async" /> : <span className={styles.wordmark}>{item.wordmark ?? item.name}</span>}
      </div>
      <div className={styles.copy}>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.text}>{item.text}</p>
      </div>
    </>
  );
  return (
    <li
      className={styles.card}
      data-on={item.onBrand ?? 'white'}
      style={{ '--brand': item.brand ?? 'var(--color-red)', '--i': index } as CSSProperties}
    >
      {item.project ? (
        // the whole card opens the case study; the looping copy is skipped by the keyboard
        <Link to={`/work/${item.project}`} className={styles.link} tabIndex={copy ? -1 : undefined}>
          {body}
        </Link>
      ) : (
        <div className={styles.link}>{body}</div>
      )}
    </li>
  );
}

/**
 * Previous collaborations on the textured ink, no grid: the heading, then every client as an
 * outlined card in one slow, endless row that runs past both edges of the page. The cards slide
 * in when the band comes into view; each opens its case study. A card fills with its brand colour on
 * hover or keyboard focus, and the row pauses while the pointer or keyboard focus is on it. With reduced motion the row stands still
 * and scrolls sideways by hand.
 */
export function CollaborationsReel({ heading, headingId, items }: { heading: string; headingId: string; items: Collaboration[] }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  return (
    <Section tone="ink" spacing="regular" aria-labelledby={headingId} className={styles.section}>
      <Container>
        <EditorialHeading id={headingId} text={heading} className={styles.heading} />
      </Container>
      <div ref={ref} className={styles.viewport} data-inview={inView}>
        <div className={styles.track}>
          <ul className={styles.row}>
            {items.map((item, i) => (
              <Card key={item.name} item={item} index={i} />
            ))}
          </ul>
          {/* the same row again, so the loop never shows its end (hidden from readers) */}
          <ul className={`${styles.row} ${styles.copyRow}`} aria-hidden="true">
            {items.map((item, i) => (
              <Card key={item.name} item={item} index={i} copy />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
