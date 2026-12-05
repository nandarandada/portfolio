import type { CSSProperties } from 'react';
import { EditorialHeading } from '../../../components/primitives/Typography';
import { useInView } from '../../../motion/useInView';
import { expertise } from '../../../content/about';
import { studies } from './ExpertiseStudies';
import styles from './AreasSection.module.css';

function Area({ item, index }: { item: (typeof expertise.items)[number]; index: number }) {
  const [ref, inView] = useInView<HTMLLIElement>({ threshold: 0.45 });
  const Study = studies[item.study];
  return (
    <li
      ref={ref}
      className={styles.area}
      data-side={index % 2 ? 'right' : 'left'}
      data-inview={inView}
      // neighbours that come into view together start a beat apart, never all at once
      style={{ '--base': `${(index % 2) * 260}ms` } as CSSProperties}
    >
      <div className={styles.study}>
        <Study />
      </div>
      <div className={styles.text}>
        <p className={styles.number}>{item.number}</p>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.line}>{item.text}</p>
      </div>
    </li>
  );
}

/**
 * Areas of expertise: seven short entries on the narrow body axis, each beside a small drawn study
 * of its discipline, the studies alternating left and right of the column. It closes the red
 * Capricho section (white line drawings on the red, no grid), after the care, what it is applied
 * to. Every study plays once as it comes into view.
 */
export function Expertise() {
  return (
    <div className={`${styles.column} ${styles.onRed}`}>
      {/* one line here: the dictionary's line break is dropped (a German break hyphen joins the word) */}
      <EditorialHeading
        id="expertise-heading"
        text={expertise.heading.replace(/-\n/g, '').replace(/\n/g, ' ')}
        className={styles.heading}
      />
      <ol className={styles.areas} aria-labelledby="expertise-heading">
        {expertise.items.map((item, i) => (
          <Area key={item.number} item={item} index={i} />
        ))}
      </ol>
    </div>
  );
}
