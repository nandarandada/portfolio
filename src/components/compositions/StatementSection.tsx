import { DisplayHeading, BodyText } from '../primitives/Typography';
import { TextLink } from '../primitives/TextLink';
import { Reveal } from '../../motion/Reveal';
import { GridPanelSection } from './GridPanelSection';
import { t } from '../../i18n/translate';
import styles from './StatementSection.module.css';

export type StatementContent = {
  /** Display-size serif statements; each entry is its own paragraph with a blank line between. */
  statements: string[];
  /** Quieter sans line under the statements. */
  supporting?: string;
  action?: { label: string; href: string };
  /** A quiet line after the action, e.g. "Older projects live on Behance." (opens in a new tab) */
  more?: { lead: string; label: string; href: string };
};

type StatementSectionProps = StatementContent & {
  id: string;
  /** Whether the first statement is the section's heading (h2) or a plain paragraph. */
  headingLevel?: 'h2' | 'p';
  /** Centre the panel and the text block on the page (width unchanged). */
  centered?: boolean;
  /** A page's ending section: the heading sits a shorter lead from the text, nearer the centre. */
  ending?: boolean;
};

/** The link arrows, set as text like the case studies' live links: → goes on within the site,
 * ↗ opens another site. */
function Arrow({ external = false }: { external?: boolean }) {
  return (
    <span aria-hidden="true" className={styles.arrow}>
      {external ? '↗' : '→'}
    </span>
  );
}

/**
 * A large serif manifesto set on a paper panel over the grid
 * (Home "We design with capricho", Figma 124:2). Also used for calls to action.
 */
export function StatementSection({ id, statements, supporting, action, more, headingLevel = 'h2', centered = false, ending = false }: StatementSectionProps) {
  const headingId = `${id}-heading`;
  return (
    <GridPanelSection start={5} span={centered ? 18 : 16} centered={centered} id={id} labelledBy={headingId}>
      <div className={[styles.stack, centered && styles.centered, ending && styles.ending].filter(Boolean).join(' ')}>
        {statements.map((statement, i) => (
          <DisplayHeading key={statement} as={i === 0 ? headingLevel : 'p'} id={i === 0 ? headingId : undefined} text={statement} className={styles.statement} />
        ))}
        {supporting && (
          <Reveal delay={200}>
            <BodyText className={styles.supporting}>{supporting}</BodyText>
          </Reveal>
        )}
        {action && (
          <Reveal delay={300} className={styles.action}>
            <TextLink href={action.href} className={styles.cta}>
              {action.label}
              <Arrow />
            </TextLink>
          </Reveal>
        )}
        {more && (
          <Reveal delay={400} className={styles.moreRow}>
            <BodyText className={styles.more}>
              {more.lead}{' '}
              <TextLink href={more.href} className={styles.cta}>
                {more.label}
                <Arrow external />
                <span className="visually-hidden"> {t('(opens in a new tab)')}</span>
              </TextLink>
            </BodyText>
          </Reveal>
        )}
      </div>
    </GridPanelSection>
  );
}
