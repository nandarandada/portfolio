import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { Surface } from '../../components/primitives/Section';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { TextLink } from '../../components/primitives/TextLink';
import { Reveal } from '../../motion/Reveal';
import { CaseIntro, CaseSection, CaseSwatches, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure } from '../../components/case/CaseMedia';
import { CaseCredits } from '../../components/case/CaseCredits';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import {
  credits,
  decisions,
  delivery,
  diagnosis,
  greatPetCareTheme,
  project,
  reference,
  start,
  structure,
  system,
  type Decision,
} from '../../content/cases/greatPetCare';
import { DocFrame, StructureExplorer } from './GreatPetCareParts';
import caseStyles from '../../components/case/Case.module.css';
import styles from './GreatPetCareCase.module.css';
import { t } from '../../i18n/translate';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Great Pet Care Account (2022): the mobile app's redesign. The story runs from the inherited
 * Pawprint app, through what the analysis found and the web account it borrowed from, to the
 * restructured map (the central moment, as an explorer), four kinds of change traced to the
 * shipped screens, the interface as one system, and delivery.
 */
export function GreatPetCareCase() {
  usePageTitle(project.title);

  return (
    <CaseTheme theme={greatPetCareTheme}>
      <div className={styles.page}>
        {/* 01 — The project: three shipped screens, then the editorial column */}
        <CaseSection tone="base" labelledBy="case-title" className={caseStyles.hero}>
          <div className={styles.stage}>
            <div className={styles.heroPhones}>
              {project.hero.map((media, i) => (
                <CaseFigure
                  key={media.id}
                  media={media}
                  reveal={false}
                  priority={i === 1}
                  hideCaption
                  className={cx(styles.phone, styles.heroPhone)}
                />
              ))}
            </div>
          </div>
          <Container>
            <div className={cx(caseStyles.column, caseStyles.columnWide, caseStyles.heroColumn)}>
              <DisplayHeading as="h1" id="case-title" text={project.title} className={cx(caseStyles.heroTitle, styles.title)} />
              <Reveal as="dl" delay={200} className={caseStyles.meta}>
                {project.meta.map((item) => (
                  <div key={item.label} className={caseStyles.metaItem}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </Reveal>
              <Reveal delay={300}>
                <ul className={caseStyles.disciplines} aria-label={t("Disciplines")}>
                  {project.disciplines.map((discipline) => (
                    <li key={discipline}>{discipline}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={400} className={styles.live}>
                <ul className={styles.liveLinks}>
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <TextLink href={link.href} className={styles.liveLink}>
                        {link.label} <span aria-hidden="true">↗</span>
                        <span className={styles.srOnly}>{' '}{t("(opens in a new tab)")}</span>
                      </TextLink>
                    </li>
                  ))}
                </ul>
                <span className={styles.liveNote}>{project.linksNote}</span>
              </Reveal>
            </div>
            {/* the lead: headline and opening paragraph in the editorial column (as on Arctic Arena) */}
            <div className={cx(caseStyles.column, styles.lead)}>
              <EditorialHeading text={project.headline} className={cx(caseStyles.columnHeading, styles.headline)} />
              <Reveal className={caseStyles.columnBody}>
                <BodyText dropCap>{project.body}</BodyText>
              </Reveal>
            </div>
          </Container>
        </CaseSection>

        {/* 02 — The starting point: Pawprint, then the same app in new colours */}
        <CaseSection tone="paper" labelledBy="ga-start">
          <Container className={caseStyles.stack}>
            <CaseIntro id="ga-start" label={start.label} heading={start.heading} body={start.body} />
            <div className={styles.row}>
              {start.screens.map((media, i) => (
                <CaseFigure key={media.id} media={media} delay={i * 100} className={styles.phone} />
              ))}
            </div>
          </Container>
        </CaseSection>

        {/* 03 — The diagnosis: three documented problems, and the app as a map of screens */}
        <CaseSection tone="base" labelledBy="ga-diagnosis">
          <Container className={caseStyles.stack}>
            <CaseIntro id="ga-diagnosis" label={diagnosis.label} heading={diagnosis.heading} body={diagnosis.body} />
            <ol className={styles.findings}>
              {diagnosis.findings.map((finding, i) => (
                <Reveal as="li" key={finding.title} delay={i * 100} className={styles.finding}>
                  <span className={styles.findingNumber} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.findingTitle}>{finding.title}</h3>
                  <blockquote className={styles.findingQuote}>
                    <p>“{finding.quote}”</p>
                  </blockquote>
                  <p className={styles.findingText}>{finding.text}</p>
                </Reveal>
              ))}
            </ol>
            <p className={styles.source}>{diagnosis.source}</p>
            <div className={styles.wide}>
              <DocFrame doc={diagnosis.screenMap} tone="dark" />
            </div>
          </Container>
        </CaseSection>

        {/* 04 — Context: the web account's model, clearly labelled as web */}
        <CaseSection tone="paper" labelledBy="ga-reference">
          <Container className={caseStyles.stackTight}>
            <CaseIntro
              id="ga-reference"
              label={reference.label}
              heading={reference.heading}
              body={reference.body}
              className={styles.pairedIntro}
            />
            <section className={styles.principles} aria-labelledby="ga-principles">
              <h3 id="ga-principles" className={styles.smallLabel}>
                {reference.principlesLabel}
              </h3>
              <ol>
                {reference.principles.map((principle, i) => (
                  <Reveal as="li" key={principle.title} delay={i * 80} className={styles.principle}>
                    <p className={styles.principleTitle}>{principle.title}</p>
                    <p>{principle.text}</p>
                  </Reveal>
                ))}
              </ol>
            </section>
            <div className={styles.referencePair}>
              <DocFrame doc={reference.account} />
              <div className={styles.webScreen}>
                <div className={styles.phoneScroll}>
                  <CaseScrollShot media={reference.webScreen} ratio="692 / 1300" />
                </div>
              </div>
            </div>
            <p className={cx(styles.contextNote, styles.bridge)}>{reference.note}</p>
          </Container>
        </CaseSection>

        {/* 05 — The central change: the app's structure before and after */}
        <CaseSection tone="paper" grid labelledBy="ga-structure">
          <Container className={caseStyles.stack}>
            <Surface snap className={styles.block}>
              <CaseIntro
                id="ga-structure"
                label={structure.label}
                heading={structure.heading}
                body={structure.body}
                className={styles.pairedIntro}
              >
                <p className={cx(styles.brief, caseStyles.highlight)}>{structure.brief}</p>
              </CaseIntro>
            </Surface>
            <Surface snap className={cx(styles.block, styles.explorerBlock)}>
              <StructureExplorer content={structure.explorer} />
            </Surface>
          </Container>
        </CaseSection>

        {/* 06 — Four kinds of change, from the change lists to the shipped screens */}
        <CaseSection tone="base" labelledBy="ga-decisions">
          <Container className={caseStyles.stack}>
            <CaseIntro id="ga-decisions" label={decisions.label} heading={decisions.heading} body={decisions.body} />
            {decisions.items.map((decision, i) => (
              <DecisionRow key={decision.title} decision={decision} index={i} />
            ))}
            <p className={styles.contextNote}>{decisions.vetsNote}</p>
          </Container>
        </CaseSection>

        {/* 07 — The implemented interface: the shipped screens as one composition, then the system */}
        <CaseSection tone="paper" labelledBy="ga-system">
          <Container className={caseStyles.stack}>
            <CaseIntro id="ga-system" label={system.label} heading={system.heading} body={system.body} />
            <figure className={styles.showcase}>
              <ul className={styles.showcaseRow} aria-label={system.bandCaption}>
                {system.band.map((media) => (
                  <li key={media.id} className={styles.showcaseItem}>
                    <CaseFigure media={media} hideCaption reveal={false} className={styles.phone} />
                    <span className={styles.showcaseName}>{media.title}</span>
                  </li>
                ))}
              </ul>
              <figcaption className={styles.showcaseCaption}>{system.bandCaption}</figcaption>
            </figure>
            <ul className={styles.noteList}>
              {system.notes.map((note, i) => (
                <Reveal as="li" key={note.title} delay={i * 80} className={styles.note}>
                  <p className={styles.noteTitle}>{note.title}</p>
                  <p>{note.text}</p>
                </Reveal>
              ))}
            </ul>
            <div className={styles.palette}>
              <CaseSwatches label={system.palette.label} note={system.palette.note} groups={system.palette.groups} />
            </div>
          </Container>
        </CaseSection>

        {/* 08 — The documents behind the map: the original sitemaps and the analysis, to explore */}
        <CaseSection tone="base" labelledBy="ga-documents">
          <Container className={caseStyles.stack}>
            <CaseIntro id="ga-documents" label={structure.evidenceLabel} heading={structure.evidenceHeading} body={structure.evidenceBody} />
            <div className={cx(styles.wide, styles.docs)}>
              {structure.evidence.map((d) => (
                <DocFrame key={d.id} doc={d} tone="dark" />
              ))}
            </div>
          </Container>
        </CaseSection>

        {/* 09 — Delivery: what shipped, what came next, and the credit */}
        <CaseSection tone="paper" labelledBy="ga-delivery">
          <Container>
            <div className={styles.delivery}>
              <CaseFigure media={delivery.icon} className={styles.icon} />
              <CaseIntro id="ga-delivery" label={delivery.label} heading={delivery.heading} body={delivery.body}>
              </CaseIntro>
            </div>
          </Container>
        </CaseSection>

        {/* Credits: the shared closing block, as on every case */}
        <CaseSection tone="base" labelledBy="ga-credits">
          <Container>
            <div className={styles.credits}>
              <CaseCredits id="ga-credits" label={credits.label} items={credits.items} statement={credits.statement} logos={credits.logos} link={credits.link} next={credits.next} />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}

/** Wireframes are sized by height, so a tall screen doesn't run down the whole column. */
const evidenceWidth = (ratio: string) => {
  const [w, h] = ratio.split('/').map(Number);
  // 40rem (640px) tall, in rem so it grows with the rest of the page on very wide screens
  return Math.round(40 * (w / h) * 1000) / 1000;
};

/** One kind of change: its title and reasoning, the documented change list, before and after. */
function DecisionRow({ decision, index }: { decision: Decision; index: number }) {
  const id = `ga-decision-${index}`;
  return (
    <section aria-labelledby={id} className={styles.decision}>
      <Reveal className={styles.decisionHead}>
        <p className={styles.kind}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> {decision.kind}
        </p>
        <h3 id={id} className={styles.decisionTitle}>
          {decision.title}
        </h3>
      </Reveal>
      <div className={styles.decisionBody}>
        <div className={styles.pairs}>
          {decision.pairs.map((pair) => (
            <div key={pair.after.id} className={styles.pairPhones}>
              <div className={styles.side}>
                <p className={styles.sideLabel}>{t("Previous app")}</p>
                <CaseFigure media={pair.before} hideCaption className={styles.phone} />
              </div>
              <div className={styles.side}>
                <p className={cx(styles.sideLabel, styles.afterLabel)}>{decision.afterLabel ?? 'Implemented'}</p>
                <CaseFigure media={pair.after} hideCaption delay={120} className={styles.phone} />
              </div>
            </div>
          ))}
          {decision.solo && (
            <div className={styles.solo}>
              <div className={styles.side}>
                <p className={cx(styles.sideLabel, styles.afterLabel)}>{decision.solo.label}</p>
                <CaseFigure media={decision.solo.media} hideCaption className={styles.phone} />
              </div>
              <p className={styles.soloCaption}>{decision.solo.caption}</p>
            </div>
          )}
        </div>
        <Reveal className={styles.changes}>
          <p>{decision.text}</p>
          {decision.lists.map((list) => (
            <div key={list.label} className={styles.list}>
              <p className={styles.smallLabel}>{list.label}</p>
              <ol>
                {list.items.map((change) => (
                  <li key={change}>{change}</li>
                ))}
              </ol>
            </div>
          ))}
          {decision.more && <p className={styles.more}>{decision.more}</p>}
          {decision.evidence && (
            <div className={styles.evidenceWrap} style={{ width: `min(100%, ${evidenceWidth(decision.evidence.aspectRatio)}rem)` }}>
              <CaseFigure media={decision.evidence} className={styles.evidence} />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
