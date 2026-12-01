import { Section } from '../../components/primitives/Section';
import { KeywordStrip } from '../../components/compositions/KeywordStrip';
import { expertise } from '../../content/home';
import styles from './HomeSections.module.css';
import { t } from '../../i18n/translate';

/** The ink band of tracked uppercase disciplines, running as an endless loop (Figma: Home, above the project grid). */
export function ExpertiseStrip() {
  return (
    <Section tone="ink" spacing="none" className={styles.strip} aria-label={t("Expertise")}>
      <KeywordStrip items={expertise} label={t("Expertise")} motion="loop" />
    </Section>
  );
}
