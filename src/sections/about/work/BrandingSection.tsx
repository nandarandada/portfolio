import { GridPanelSection } from '../../../components/compositions/GridPanelSection';
import { BodyText, EditorialHeading } from '../../../components/primitives/Typography';
import { Reveal } from '../../../motion/Reveal';
import { brandingApproach } from '../../../content/about';
import styles from './CollaborationSection.module.css';

/** How I approach brand identity: research and exploration as tools for alignment. Same form as the collaboration note. */
export function BrandingSection() {
  return (
    <GridPanelSection start={5} span={18} centered id="branding" labelledBy="branding-heading">
      <div className={styles.stack}>
        <EditorialHeading id="branding-heading" text={brandingApproach.headline} className={styles.heading} />
        <Reveal className={styles.body}>
          {brandingApproach.body.map((paragraph) => (
            <BodyText key={paragraph} className={styles.paragraph}>
              {paragraph}
            </BodyText>
          ))}
        </Reveal>
      </div>
    </GridPanelSection>
  );
}
