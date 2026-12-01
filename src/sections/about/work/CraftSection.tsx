import { Section } from '../../../components/primitives/Section';
import { Container } from '../../../components/primitives/Container';
import { Reveal } from '../../../motion/Reveal';
import { useInView } from '../../../motion/useInView';
import { craft } from '../../../content/about';
import { Expertise } from './AreasSection';
import styles from './CraftSection.module.css';

/**
 * Craft makes the difference, on the red textured surface, set as a dictionary entry: the
 * Brazilian word large, its grammar and one-line definition in the narrow column, then a fine
 * line down to the closing sentence. The line draws once in view and the sentence lands after it.
 * The areas of expertise close the section: what the care is applied to.
 */
export function CraftSection() {
  const [closingRef, closingInView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  return (
    <Section tone="red" spacing="spacious" aria-labelledby="craft-heading">
      <Container className={styles.inner}>
        <div className={styles.statement}>
          <p className={styles.eyebrow}>{craft.eyebrow}</p>
          <h2 id="craft-heading" className={styles.word} lang="pt-BR">
            {craft.word}
          </h2>
          <Reveal className={styles.entry}>
            <p className={styles.grammar}>{craft.grammar}</p>
            <p className={styles.definition}>{craft.definition}</p>
          </Reveal>
        </div>
        <div ref={closingRef} className={styles.closing} data-inview={closingInView}>
          <span className={styles.rule} aria-hidden="true" />
          <p className={styles.closingText}>{craft.closing}</p>
        </div>
        <Expertise />
      </Container>
    </Section>
  );
}
