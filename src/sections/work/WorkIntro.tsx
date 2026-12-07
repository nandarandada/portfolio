import type { ReactNode } from 'react';
import { Section } from '../../components/primitives/Section';
import { Container } from '../../components/primitives/Container';
import { DisplayHeading } from '../../components/primitives/Typography';
import { EditorialGridBackground } from '../../components/primitives/EditorialGridBackground';
import { workPage } from '../../content/work';
import styles from './WorkIntro.module.css';
import { MotionToggle } from '../../components/primitives/MotionToggle';

/**
 * Work opens briefly and hands over to the projects: the headline (no subtitle, removed
 * 2026-11-27), the filter under it, and one full-width row of the red grid along the bottom
 * edge like a ruler leading into the collection.
 */
export function WorkIntro({ children }: { children?: ReactNode }) {
  return (
    <Section tone="dark" spacing="none" className={styles.intro} aria-labelledby="work-title">
      <EditorialGridBackground region={{ left: 0, bottom: 0, width: 'full', height: 1 }} />
      <Container className={styles.inner}>
        <DisplayHeading as="h1" id="work-title" text={workPage.intro.headline} className={styles.headline} />
        {children && (
          <div className={styles.filterRow}>
            {children}
            <MotionToggle className={styles.motion} />
          </div>
        )}
      </Container>
    </Section>
  );
}
