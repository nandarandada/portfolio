import { Section } from '../../components/primitives/Section';
import { Container } from '../../components/primitives/Container';
import { BodyText, EditorialHeading } from '../../components/primitives/Typography';
import { KeywordStrip } from '../../components/compositions/KeywordStrip';
import { Reveal } from '../../motion/Reveal';
import { ImageReveal } from '../../motion/ImageReveal';
import { MediaPlaceholder } from '../../components/primitives/Media';
import { fromPhotoshop, practiceEvolution } from '../../content/about';
import styles from './AboutSections.module.css';
import { t } from '../../i18n/translate';

/**
 * The evolution as a looping keyword line, then "From Photoshop to product strategy"
 * (Figma Frame 512 language), and a reserved wide image under the text.
 */
export function PracticeEvolution() {
  return (
    <Section tone="ink" spacing="spacious" className={styles.evolutionSection} aria-labelledby="photoshop-heading">
      <KeywordStrip items={practiceEvolution.evolution} label={t("From visual design to building, in order")} motion="loop" />
      <Container className={styles.centeredColumn}>
        <div className={styles.photoshop}>
          <EditorialHeading id="photoshop-heading" text={fromPhotoshop.headline} />
          <Reveal className={styles.narrow}>
            {fromPhotoshop.body.map((paragraph, i) => (
              <BodyText key={i} measure="narrow" dropCap={i === 0}>
                {paragraph}
              </BodyText>
            ))}
          </Reveal>
        </div>
        <ImageReveal className={styles.photoshopMedia}>
          <MediaPlaceholder media={fromPhotoshop.media} />
        </ImageReveal>
      </Container>
    </Section>
  );
}
