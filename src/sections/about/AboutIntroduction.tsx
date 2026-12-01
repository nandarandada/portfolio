import { EditorialTextSection } from '../../components/compositions/EditorialTextSection';
import { aboutIntroduction } from '../../content/about';
import { Section } from '../../components/primitives/Section';
import { EditorialGridBackground } from '../../components/primitives/EditorialGridBackground';
import { Container } from '../../components/primitives/Container';
import { MediaPlaceholder } from '../../components/primitives/Media';
import { ImageReveal } from '../../motion/ImageReveal';
import styles from './AboutIntroduction.module.css';
import { t } from '../../i18n/translate';

/**
 * The Louvre portrait first, in its own 3 : 4 format (the Fuji band above it was removed
 * 2026-11-28), then the metadata and introduction on paper, framed by the side grids.
 */
export function AboutIntroduction() {
  return (
    <>
      <Section tone="light" spacing="none" className={styles.portraitSection} aria-label={t("Portrait")}>
        {/* faint grid, whole, in both margins beside the photo */}
        <EditorialGridBackground variant="paper" region={{ left: 0, top: 0, width: 5, height: 'full' }} side hideBelow="tablet" />
        <EditorialGridBackground variant="paper" region={{ right: 0, top: 0, width: 5, height: 'full' }} side hideBelow="tablet" />
        <Container>
          <ImageReveal className={styles.portrait}>
            <MediaPlaceholder media={aboutIntroduction.portraitSecond} />
          </ImageReveal>
        </Container>
      </Section>
      <EditorialTextSection
        id="introduction"
        tone="light"
        label={t("Introduction")}
        lines={aboutIntroduction.metadata}
        body={aboutIntroduction.body}
        heading={aboutIntroduction.goal}
        order="body-first"
        grids={[
          // grid style 1: faint grid at both sides (5 squares on desktop, 3 on tablet), wide white between
          { region: { left: 0, top: 0, width: 5, height: 'full' }, variant: 'paper', side: true, hideBelow: 'tablet' },
          { region: { left: 0, top: 0, width: 5, height: 9 }, inkVerticals: true, side: true, hideBelow: 'desktop' },
          { region: { right: 0, top: 0, width: 5, height: 'full' }, variant: 'paper', side: true, hideBelow: 'tablet' },
          { region: { right: 0, top: 5, width: 3, height: 6 }, hideBelow: 'desktop' },
        ]}
      />
    </>
  );
}
