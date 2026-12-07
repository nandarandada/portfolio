import { useState, type CSSProperties } from 'react';
import { usePageTitle } from '../usePageTitle';
import { findProject } from '../../content/projects';
import { Container } from '../../components/primitives/Container';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure, Zoomable } from '../../components/case/CaseMedia';
import { CaseCredits } from '../../components/case/CaseCredits';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import { apposeTheme } from '../../content/cases/appose';
import {
  annotations,
  challenge,
  credits,
  implementation,
  navigation,
  outcome,
  project,
  research,
  setup,
  turningIndex,
  turningPoints,
  visualise,
  type AnnotationKey,
  type Decision,
  type TurningPoint,
} from '../../content/cases/apposeOrganization';
import { OrgModels } from './OrgModels';
import { OrgNavigator } from './OrgNavigator';
import caseStyles from '../../components/case/Case.module.css';
import styles from './ApposeOrganizationCase.module.css';
import { t as tr } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

const MarginGrid = () => (
  <>
    <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 8 }} hideBelow="desktop" />
    <CaseGridLines region={{ left: 0, top: 8, width: 4, height: 3 }} strength="faint" hideBelow="desktop" />
    <CaseGridLines region={{ right: 0, top: 2, width: 4, height: 9 }} strength="faint" hideBelow="desktop" />
    <CaseGridLines region={{ right: 0, top: 4, width: 2, height: 6 }} hideBelow="desktop" />
  </>
);

/** What we explored → what changed → why we moved on: one analytical block per transition. */
function DecisionBlock({ d, final = false }: { d: Decision; final?: boolean }) {
  return (
    <dl className={styles.decision}>
      {[
        ['What we explored', d.explored],
        ['What changed', d.changed],
        [final ? 'Where it led' : 'Why we moved forward', d.next],
      ].map(([label, text], i) => (
        <div key={label} className={cx(styles.flowStep, i === 2 && styles.flowLast)}>
          <dt>{tr(label)}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** One of the two defining decisions: real screens side by side, strengths and limits of both. */
function Turning({ t }: { t: TurningPoint }) {
  return (
    <section id={t.id} tabIndex={-1} className={styles.turning} aria-labelledby={`${t.id}-title`}>
      <header className={styles.turningHead}>
        <span className={styles.turningNo}>{t.number}</span>
        <h3 id={`${t.id}-title`} className={styles.turningTitle}>
          {t.title}
        </h3>
        <p className={styles.turningQ}>{t.question}</p>
      </header>
      <div className={styles.turningSides}>
        {[t.a, t.b].map((side, i) => (
          <figure key={side.label} className={cx(styles.side, i === 1 && styles.sideChosen)}>
            <figcaption className={styles.sideHead}>
              <span className={styles.sideTag}>{side.tag}</span>
              <strong className={styles.sideLabel}>{side.label}</strong>
            </figcaption>
            <Zoomable media={side.media}><img src={side.media.src} {...responsive(side.media.src)} alt={side.media.alt} loading="lazy" decoding="async" style={{ aspectRatio: side.media.aspectRatio } as CSSProperties} /></Zoomable>
            <p className={styles.sideCaption}>{side.caption}</p>
            <div className={styles.sideLists}>
              <div>
                <p className={styles.sideListLabel}>{tr("Strengths")}</p>
                <ul className={styles.plus}>
                  {side.strengths.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={styles.sideListLabel}>{tr("Limits")}</p>
                <ul className={styles.minus}>
                  {side.limits.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </figure>
        ))}
      </div>
      <p className={styles.verdict}>{t.verdict}</p>
      {t.note && <p className={styles.turningNote}>{t.note}</p>}
    </section>
  );
}

/**
 * Appose — designing flexible organisational navigation: an in-house product UX case. The story
 * follows the real material (discovery deck, V1–V3, final), explains each transition, and ends
 * with an annotated rebuild of the final layered navigation.
 */
export function ApposeOrganizationCase() {
  // the tab carries the project's name as on the Work page, like every other case
  usePageTitle(findProject('appose-organization')?.title ?? project.title);
  const [note, setNote] = useState<AnnotationKey>('overview');
  const [touched, setTouched] = useState(false);
  const a = annotations[note];

  return (
    <CaseTheme theme={apposeTheme}>
      <div className={styles.page}>
        {/* 01 — The product, the problem, my role and the idea, on the first screen */}
        <CaseSection tone="base" labelledBy="case-title" className={cx(caseStyles.hero, styles.grain)}>
          <div className={styles.stage}>
            <img src={project.hero.src} {...responsive(project.hero.src)} alt={project.hero.alt} fetchPriority="high" style={{ aspectRatio: project.hero.aspectRatio } as CSSProperties} />
          </div>
          <Container>
            <div className={cx(caseStyles.column, caseStyles.columnWide, caseStyles.heroColumn)}>
              <DisplayHeading as="h1" id="case-title" text={project.title} className={caseStyles.heroTitle} />
              <p className={styles.subtitle}>{project.subtitle}</p>
              <p className={styles.supporting}>{project.supporting}</p>
              <Reveal as="dl" delay={200} className={caseStyles.meta}>
                {project.meta.map((item) => (
                  <div key={item.label} className={caseStyles.metaItem}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </Reveal>
              <Reveal delay={300}>
                <ul className={caseStyles.disciplines} aria-label={tr("Disciplines")}>
                  {project.disciplines.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className={cx(caseStyles.column, styles.lead)}>
              <EditorialHeading text={project.headline} className={cx(caseStyles.columnHeading, styles.headline)} />
              <Reveal className={caseStyles.columnBody}>
                <BodyText dropCap>{project.body}</BodyText>
              </Reveal>
            </div>
            <nav className={styles.turningIndex} aria-label={turningIndex.label}>
              <p className={styles.blockLabel}>{turningIndex.label}</p>
              <ol>
                {turningPoints.map((t) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      onClick={(e) => {
                        const target = document.getElementById(t.id);
                        if (!target) return;
                        e.preventDefault();
                        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
                        history.replaceState(null, '', `#${t.id}`);
                        target.focus({ preventScroll: true });
                      }}
                    >
                      <span className={styles.turningNo}>{t.number}</span>
                      <span>{t.title}</span>
                      <span className={styles.turningArrow} aria-hidden="true">
                        ↓
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Container>
        </CaseSection>

        {/* 02 — The challenge */}
        <CaseSection tone="paper" labelledBy="ao-challenge">
          <MarginGrid />
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-challenge" label={challenge.label} heading={challenge.heading} body={challenge.body}>
              <figure className={cx(styles.quote, caseStyles.highlight)}>
                <blockquote>“{challenge.goal}”</blockquote>
                <figcaption className={caseStyles.caption}>{challenge.goalLabel}</figcaption>
              </figure>
              <div className={styles.questions}>
                <p className={styles.blockLabel}>{challenge.questionsLabel}</p>
                <ul>
                  {challenge.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
            </CaseIntro>
          </Container>
        </CaseSection>

        {/* 03 — Researching organisational structures */}
        <CaseSection tone="base" labelledBy="ao-research" className={styles.grain}>
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-research" label={research.label} heading={research.heading} body={research.body} />
            <div className={styles.wide}>
              <p className={styles.blockLabel}>{research.modelsLabel}</p>
              <OrgModels label={research.modelsLabel} />
            </div>
            <div className={styles.wide}>
              <DecisionBlock d={research.decision} />
            </div>
          </Container>
        </CaseSection>

        {/* 04 — From guided setup to flexible units */}
        <CaseSection tone="paper" labelledBy="ao-setup">
          <MarginGrid />
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-setup" label={setup.label} heading={setup.heading} body={setup.body} />
            <Turning t={turningPoints[0]} />
            <div className={styles.walk}>
              <p className={styles.blockLabel}>{setup.walkthroughLabel}</p>
              <CaseScrollShot media={setup.walkthrough} ratio="1600 / 1000" hint={setup.walkthroughHint} />
            </div>
            <div className={styles.narrow}>
              <p className={styles.blockLabel}>{setup.sizesLabel}</p>
              <table className={styles.sizes}>
                <thead>
                  <tr>
                    <th scope="col">{tr("Level")}</th>
                    <th scope="col">{tr("Small")}</th>
                    <th scope="col">{tr("Medium")}</th>
                    <th scope="col">{tr("Big")}</th>
                  </tr>
                </thead>
                <tbody>
                  {setup.sizes.map(([u, ...v]) => (
                    <tr key={u}>
                      <th scope="row">{u}</th>
                      {v.map((x, i) => (
                        <td key={i}>{x}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={cx(caseStyles.caption, styles.tableNote)}>{setup.sizesNote}</p>
            </div>
          </Container>
        </CaseSection>

        {/* 05 — Exploring structure visualisations: V1, V2, V2.2/V3, each with its reasoning */}
        <CaseSection tone="paper" labelledBy="ao-visual" className={styles.follow}>
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-visual" label={visualise.label} heading={visualise.heading} body={visualise.body} />

            <article className={styles.wide} aria-labelledby="ao-v1">
              <h3 id="ao-v1" className={styles.stepTitle}>
                {visualise.v1.title}
              </h3>
              <DecisionBlock d={visualise.v1.decision} />
            </article>

            <article className={styles.wide} aria-labelledby="ao-v2">
              <h3 id="ao-v2" className={styles.stepTitle}>
                {visualise.v2.title}
              </h3>
              <DecisionBlock d={visualise.v2.decision} />
              <CaseFigure media={visualise.v2.shot} className={styles.shot} />
            </article>

            <article className={styles.wide} aria-labelledby="ao-v3">
              <h3 id="ao-v3" className={styles.stepTitle}>
                {visualise.v3.title}
              </h3>
              <DecisionBlock d={visualise.v3.decision} />
              <div className={styles.stackShots}>
                {visualise.v3.media.map((m) => (
                  <CaseFigure key={m.id} media={m} className={styles.shot} />
                ))}
              </div>
            </article>
          </Container>
        </CaseSection>

        {/* 06 — Navigating organisational layers: the idea, the shift, then the annotated explorer */}
        <CaseSection tone="base" labelledBy="ao-nav" className={styles.grain}>
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-nav" label={navigation.label} heading={navigation.heading} body={navigation.body} />
            <Turning t={turningPoints[1]} />

            <section className={styles.explorer} aria-labelledby="ao-try">
              <div className={styles.explorerIntro}>
                <h3 id="ao-try" className={styles.subTitle}>
                  {navigation.tryLabel}
                </h3>
                <p className={styles.subText}>{navigation.tryText}</p>
              </div>
              <p className={cx(styles.explorerHint, touched && styles.explorerHintGone)} aria-hidden={touched}>
                <span aria-hidden="true">→</span> {navigation.hint}
              </p>
              <div className={styles.explorerGrid}>
                <OrgNavigator
                  onState={(k) => {
                    setNote(k);
                    setTouched(true);
                  }}
                  focus={a.column}
                />
                <div className={styles.annotation} role="note" aria-label={tr("Why this works this way")}>
                  <p className={styles.blockLabel}>{tr("Design decision")}</p>
                  <div key={note} className={styles.annotationBody} aria-live="polite">
                    <span className={styles.annotationCol}>{tr(['', 'Units', note === 'search' ? 'Search' : 'Job roles', 'Role'][a.column])}</span>
                    <h4 className={styles.annotationTitle}>{a.title}</h4>
                    <p className={styles.subText}>{a.text}</p>
                  </div>
                  <p className={styles.annotationNote}>{tr("The design intent, not a measured result.")}</p>
                </div>
              </div>
            </section>
          </Container>
        </CaseSection>

        {/* 07 — Designing for implementation */}
        <CaseSection tone="paper" labelledBy="ao-impl">
          <MarginGrid />
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-impl" label={implementation.label} heading={implementation.heading} body={implementation.body} />
            <div className={cx(styles.wide, styles.scope)}>
              {implementation.columns.map((c) => (
                <section key={c.title} className={styles.scopeCol} aria-label={c.title}>
                  <h3 className={styles.blockLabel}>{c.title}</h3>
                  <ul>
                    {c.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <p className={cx(caseStyles.caption, styles.wide)}>{implementation.columnsNote}</p>
            {implementation.screens.map((m) => (
              <div key={m.id} className={styles.wide}>
                <CaseFigure media={m} className={styles.shot} />
              </div>
            ))}
          </Container>
        </CaseSection>

        {/* 08 — Outcome and limitations */}
        <CaseSection tone="base" labelledBy="ao-outcome" className={styles.grain}>
          <Container className={cx(caseStyles.stack, styles.tight)}>
            <CaseIntro id="ao-outcome" label={outcome.label} heading={outcome.heading} />
            <dl className={styles.outcome}>
              {outcome.blocks.map((b) => (
                <div key={b.title}>
                  <dt>{b.title}</dt>
                  <dd>{b.text}</dd>
                </div>
              ))}
            </dl>
            <p className={cx(caseStyles.caption, styles.attribution)}>{outcome.attribution}</p>
            <p className={styles.lesson}>{outcome.lesson}</p>
          </Container>
        </CaseSection>

        {/* 09 — Credits */}
        <CaseSection tone="base" labelledBy="ao-credits" className={styles.grain}>
          <Container>
            <div className={styles.credits}>
              <CaseCredits id="ao-credits" label={credits.label} items={credits.items} statement={credits.statement} link={credits.link} next={credits.next} />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}
