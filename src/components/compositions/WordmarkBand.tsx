import { Section } from '../primitives/Section';
import { FrosaReel } from './FrosaReel';
import { MotionToggle } from '../primitives/MotionToggle';
import styles from './WordmarkBand.module.css';
import { t } from '../../i18n/translate';

/**
 * Flat red band carrying the edge-to-edge FROSA wordmark (Figma: Home, under the hero). It plays
 * as a short film: the letters grow around the O, project images change inside it, and the brand
 * symbol closes from its separate pieces (FrosaReel).
 */
export function WordmarkBand() {
  return (
    <Section tone="red" texture={false} spacing="none" className={styles.band} aria-label={t("Frosa")}>
      <FrosaReel />
      <MotionToggle className={styles.toggle} />
    </Section>
  );
}
