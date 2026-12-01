import { Section } from '../../components/primitives/Section';
import { Container } from '../../components/primitives/Container';
import { DisplayHeading } from '../../components/primitives/Typography';
import { EditorialGridBackground } from '../../components/primitives/EditorialGridBackground';
import { aboutHero } from '../../content/about';
import styles from './AboutHero.module.css';

/**
 * About opens with the headline only (the supporting sentence was removed at Fernanda's request).
 * Headline in a controlled editorial measure (natural, balanced wrapping — no fixed breaks).
 * A red grid block on the right is the counterweight.
 */
export function AboutHero() {
  return (
    <Section tone="dark" spacing="none" className={styles.hero} aria-labelledby="about-title">
      <EditorialGridBackground region={{ right: 0, top: 5, width: 5, height: 8 }} hideBelow="desktop" />
      <Container className={styles.inner}>
        <DisplayHeading as="h1" id="about-title" text={aboutHero.headline} className={styles.headline} />
      </Container>
    </Section>
  );
}
