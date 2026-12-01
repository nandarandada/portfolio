import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure } from '../../components/case/CaseMedia';
import { CaseCredits } from '../../components/case/CaseCredits';
import {
  competition,
  credits,
  decisions,
  evolution,
  experiment,
  letsBookTheme,
  opportunities,
  outcomes,
  pricing,
  project,
  prototypeIntro,
  rules,
  structure,
} from '../../content/cases/letsBook';
import { BoardFrame, ScrollPage, Shot } from './LetsBookParts';
import { LetsBookBookingExplorer } from './LetsBookBookingExplorer';
import caseStyles from '../../components/case/Case.module.css';
import styles from './LetsBookCase.module.css';
import { t } from '../../i18n/translate';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Letsbook: the continuous evolution of a B2B2C booking engine. Built on the shared case system
 * (FROSA_DESIGN_SYSTEM.md; headings placed as in Guaw). The story runs from the product and how
 * work entered it, through research and the competitive analysis, to the improvements, the rooms
 * experiment, the booking rules (with a retrospective prototype) and the cart. Every claim is
 * mapped to its source in docs/lets-book-development-note.md.
 */
export function LetsBookCase() {
  usePageTitle(project.title);

  return (
    <CaseTheme theme={letsBookTheme}>
      <div className={styles.page}>
        {/* Hero: the final desktop room page, the phone in front, then the title and lead */}
        <CaseSection tone="base" labelledBy="case-title" className={caseStyles.hero}>
          <div className={styles.stage}>
            <div className={styles.heroScreens}>
              <CaseFigure media={project.heroDesktop} reveal={false} priority hideCaption className={styles.screen} />
              <CaseFigure media={project.heroMobile} reveal={false} priority hideCaption className={cx(styles.phone, styles.heroPhone)} />
            </div>
          </div>
          <Container>
            <div className={cx(caseStyles.column, caseStyles.columnWide, caseStyles.heroColumn)}>
              <DisplayHeading as="h1" id="case-title" text={project.title} className={caseStyles.heroTitle} />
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

        {/* 01 — Continuous product evolution */}
        <CaseSection tone="paper" labelledBy="lb-evolution">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 9 }} hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 3, height: 12 }} strength="faint" hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-evolution" label={evolution.label} heading={evolution.heading} body={evolution.body} />
            <ul className={styles.perspectives}>
              {evolution.perspectives.map((p, i) => (
                <Reveal as="li" key={p.title} delay={i * 80}>
                  <p className={styles.perspectiveTitle}>{p.title}</p>
                  <p>{p.text}</p>
                </Reveal>
              ))}
            </ul>
            <div className={styles.beforePage}>
              <ScrollPage media={evolution.before} ratio="1400 / 1000" start={0.5} className={styles.paperShot} />
              <p className={styles.caption}>{evolution.beforeCaption}</p>
            </div>
          </Container>
        </CaseSection>

        {/* 02 — Structuring product development */}
        <CaseSection tone="base" labelledBy="lb-structure">
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-structure" label={structure.label} heading={structure.heading} body={structure.body} />
            <Reveal as="figure" className={styles.bigQuestion}>
              <blockquote>
                <p>“{structure.question.text}”</p>
              </blockquote>
              <figcaption>
                <span>{structure.question.source}</span>
                <span>{structure.question.status}</span>
              </figcaption>
            </Reveal>
            <dl className={styles.inputs}>
              {structure.inputs.map((input, i) => (
                <Reveal key={input.label} delay={i * 60}>
                  <dt>
                    <span>{input.label}</span>
                    <span className={styles.inputEn}>{input.role}</span>
                  </dt>
                  <dd>{input.text}</dd>
                </Reveal>
              ))}
            </dl>
            <BoardFrame doc={structure.process} original={structure.processOriginal} tone="dark" />
            {/* the repositioning project and Customer Success, each in the editorial column: the
                heading on the heading edge, the text in the narrow body column (as on Arctic Arena) */}
            <section className={caseStyles.column} aria-labelledby="lb-phases">
              <h3 id="lb-phases" className={cx(styles.subheading, caseStyles.columnHeading)}>
                {structure.repositioning.heading}
              </h3>
              <div className={cx(caseStyles.columnBody, styles.columnText)}>
                <p className={styles.text}>{structure.repositioning.text}</p>
                <ol className={styles.phaseList}>
                  {structure.repositioning.phases.map((phase) => (
                    <li key={phase.n}>
                      <span className={styles.phaseN}>{phase.n}</span>
                      <span className={styles.phasePt}>{phase.en}</span>
                    </li>
                  ))}
                </ol>
                <p className={styles.caption}>{structure.repositioning.source}</p>
              </div>
            </section>
            <section className={caseStyles.column} aria-labelledby="lb-cs">
              <h3 id="lb-cs" className={cx(styles.subheading, caseStyles.columnHeading)}>
                {structure.customerSuccess.heading}
              </h3>
              <div className={cx(caseStyles.columnBody, styles.columnText)}>
                <p className={styles.text}>{structure.customerSuccess.text}</p>
              </div>
            </section>
          </Container>
        </CaseSection>

        {/* 03 — Understanding booking decisions */}
        <CaseSection tone="paper" labelledBy="lb-decisions">
          <CaseGridLines region={{ right: 0, top: 0, width: 4, height: 10 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-decisions" label={decisions.label} heading={decisions.heading} body={decisions.body} />
            <div className={styles.research}>
              <section aria-labelledby="lb-factors">
                <h3 id="lb-factors" className={styles.smallHeading}>
                  {t("Ten decision factors")}
                </h3>
                <ol className={styles.factors}>
                  {decisions.factors.map((f) => (
                    <li key={f.en}>
                      <span>{f.en}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <section aria-labelledby="lb-studies">
                <h3 id="lb-studies" className={styles.smallHeading}>
                  {t("Four studies, kept with their dates")}
                </h3>
                <ul className={styles.studies}>
                  {decisions.studies.map((s) => (
                    <li key={s.source}>
                      <span className={styles.studyYear}>{s.year}</span>
                      <span className={styles.studySource}>{s.source}</span>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className={styles.profilesBlock} aria-labelledby="lb-profiles">
              <div className={styles.blockHead}>
                <h3 id="lb-profiles" className={styles.subheading}>
                  {t("Eight traveller profiles")}
                </h3>
                <p className={styles.text}>{decisions.profilesIntro}</p>
              </div>
              <ul className={styles.profiles}>
                {decisions.profiles.map((p, i) => (
                  <Reveal as="li" key={p.en} delay={(i % 4) * 60} className={styles.profile}>
                    <p className={styles.profileName}>{p.en}</p>
                    <div className={styles.profileNeed}>
                      <p className={styles.profileKicker}>{t("Traveller")}</p>
                      <p>{p.need}</p>
                    </div>
                    <div className={cx(styles.profileOpps, p.notes.length === 0 && styles.profileOppsEmpty)}>
                      <p className={styles.profileKicker}>{t("Product opportunities")}</p>
                      {p.notes.length > 0 ? (
                        <ul>
                          {p.notes.map((n) => (
                            <li key={n}>{n}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className={styles.profileNone}>{t("None noted on the board for this profile.")}</p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </ul>
            </section>

            <div className={styles.split}>
              <section aria-labelledby="lb-questionnaire">
                <h3 id="lb-questionnaire" className={styles.subheading}>
                  {decisions.questionnaire.heading}
                </h3>
                <p className={styles.text}>{decisions.questionnaire.text}</p>
              </section>
              <ol className={styles.questions}>
                {decisions.questionnaire.questions.map((q) => (
                  <li key={q.en}>{q.en}</li>
                ))}
              </ol>
            </div>
            <BoardFrame doc={decisions.board} original={decisions.original} />
          </Container>
        </CaseSection>

        {/* 04 — Competitive landscape */}
        <CaseSection tone="paper" labelledBy="lb-competition" className={styles.joined}>
          <CaseGridLines region={{ left: 0, top: 2, width: 3, height: 9 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-competition" label={competition.label} heading={competition.heading} body={competition.body} />
            <section className={styles.omnibees} aria-labelledby="lb-omnibees">
              <Reveal className={styles.omnibeesText}>
                <h3 id="lb-omnibees" className={styles.subheading}>
                  {t("Omnibees, the main competitor")}
                </h3>
                <blockquote className={styles.quote}>
                  <p>{competition.omnibees.quote}</p>
                  <footer>{competition.omnibees.quoteSource}</footer>
                </blockquote>
              </Reveal>
              <Reveal className={styles.omnibeesList} delay={120}>
                <p className={styles.smallHeading}>{t("Highlighted on the board")}</p>
                <ul>
                  {competition.omnibees.highlighted.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={styles.question}>{competition.omnibees.question}</p>
              </Reveal>
            </section>

            <div className={styles.matrixWrap} role="region" aria-label={t("The six engines, as documented")} tabIndex={0}>
              <table className={styles.matrix}>
                <caption className={styles.srOnly}>{t("The six engines analysed, in the words of the original analysis")}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t("Engine")}</th>
                    <th scope="col">{t("Strategy, in a few words")}</th>
                    <th scope="col">{t("What stood out")}</th>
                    <th scope="col">{t("Question raised for Letsbook")}</th>
                  </tr>
                </thead>
                <tbody>
                  {competition.engines.map((e) => (
                    <tr key={e.name} className={e.name === 'Omnibees' ? styles.matrixMain : undefined}>
                      <th scope="row">{e.name}</th>
                      <td className={styles.matrixWords} data-label={t("Strategy, in a few words")}>
                        {e.words}
                      </td>
                      <td data-label={t("What stood out")}>{e.noted}</td>
                      <td data-label={t("Question raised")}>{e.question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <BoardFrame doc={competition.board} original={competition.original} />
          </Container>
        </CaseSection>

        {/* 05 — From research to design */}
        <CaseSection tone="base" labelledBy="lb-opportunities">
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-opportunities" label={opportunities.label} heading={opportunities.heading} body={opportunities.body} />
            <ol className={styles.improvements}>
              {opportunities.improvements.map((imp, i) => (
                <li key={imp.title} className={styles.improvement}>
                  <div className={styles.improvementText}>
                    <p className={styles.improvementN}>{String(i + 1).padStart(2, '0')}</p>
                    <h3 className={styles.improvementTitle}>{imp.title}</h3>
                    <p className={styles.improvementFrom}>{t("Seen in")}{' '}{imp.from}</p>
                  </div>
                  <Shot media={imp.media} className={styles.screen} />
                </li>
              ))}
            </ol>
            <p className={cx(styles.caption, styles.improvementsCaption)}>
              {t("Each pair: the room page as it was, then the change, from the board of improvements based on the benchmarks. All six were implemented.")}
            </p>

            <section className={styles.hotel} aria-labelledby="lb-hotel">
              <Reveal className={styles.sideText}>
                <h3 id="lb-hotel" className={styles.subheading}>
                  {opportunities.hotel.title}
                </h3>
                <p className={styles.text}>{opportunities.hotel.text}</p>
              </Reveal>
              <div className={styles.pair}>
                <ScrollPage media={opportunities.hotel.before} ratio="1400 / 1500" label={t("Before")} className={styles.screen} />
                <ScrollPage
                  media={opportunities.hotel.after}
                  ratio="1400 / 1500"
                  label={
                    <>
                      {t("After")}{' '}<span className={styles.tag}>{t("Implemented")}</span>
                    </>
                  }
                  className={styles.screen}
                />
              </div>
            </section>
          </Container>
        </CaseSection>

        {/* 06 — Testing room and rate selection */}
        <CaseSection tone="base" labelledBy="lb-experiment" className={styles.joined}>
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-experiment" label={experiment.label} heading={experiment.heading} body={experiment.body} />
            <Reveal className={styles.hypothesis}>
              <p className={styles.hypothesisLabel}>{t("Hypothesis · expected behaviour")}</p>
              <p className={styles.hypothesisPt}>“{experiment.hypothesis.en}”</p>
              <p className={styles.hypothesisEn}>{t("Translated from the original test board.")}</p>
            </Reveal>
            <ol className={styles.variants}>
              {experiment.variants.map((v) => (
                <li key={v.key} className={styles.variant}>
                  <p className={styles.variantKey}>
                    {v.key}
                    {v.key === 'B' && <span className={styles.tag}>{t("Test winner · went live")}</span>}
                    {v.key === 'C' && <span className={cx(styles.tag, styles.tagOutline)}>{t("Marked on the board")}</span>}
                  </p>
                  <h3 className={styles.variantTitle}>{v.title}</h3>
                  <dl className={styles.variantFacts}>
                    <div>
                      <dt>{t("Layout")}</dt>
                      <dd>{v.layout}</dd>
                    </div>
                    <div>
                      <dt>{t("Rates in view")}</dt>
                      <dd>{v.rates}</dd>
                    </div>
                    <div>
                      <dt>{t("Monitored")}</dt>
                      <dd>{v.monitored}</dd>
                    </div>
                  </dl>
                  <p className={styles.variantText}>{v.text}</p>
                  <ScrollPage media={v.media} ratio="1400 / 1900" className={styles.screen} />
                </li>
              ))}
            </ol>
            <dl className={styles.outcome}>
              <div>
                <dt>{t("Result")}</dt>
                <dd>{experiment.outcome.result}</dd>
              </div>
              <div>
                <dt>{t("Implemented")}</dt>
                <dd>{experiment.outcome.implemented}</dd>
              </div>
              <div>
                <dt>{t("On the board")}</dt>
                <dd>{experiment.outcome.board}</dd>
              </div>
              <div>
                <dt>{t("Numbers")}</dt>
                <dd>{experiment.outcome.data}</dd>
              </div>
            </dl>
          </Container>
        </CaseSection>

        {/* 07 — Simplifying booking rules, with the prototype */}
        <CaseSection tone="paper" labelledBy="lb-rules">
          <CaseGridLines region={{ left: 0, top: 0, width: 3, height: 10 }} hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 2, height: 8 }} strength="faint" hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-rules" label={rules.label} heading={rules.heading} body={rules.body} />
            <div className={styles.prototypeSheet}>
              <header className={styles.protoIntro}>
                <p className={styles.protoKicker}>
                  <span className={styles.liveDot} aria-hidden="true" />
                  {prototypeIntro.label}
                </p>
                <h3 className={styles.subheading}>{prototypeIntro.heading}</h3>
                <p className={styles.text}>{prototypeIntro.text}</p>
                <ul className={styles.tryList} aria-label={t("Things to try")}>
                  {prototypeIntro.tryList.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </header>
              <LetsBookBookingExplorer />
            </div>
            <div className={styles.rulesBlock}>
              <table className={styles.rulesTable}>
                <caption className={styles.srOnly}>{t("Business rules and the interaction designed for each")}</caption>
                <thead>
                  <tr>
                    <th scope="col">{t("Rule, defined by the product team")}</th>
                    <th scope="col">{t("How the interface carries it, my design")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rules.table.map((r) => (
                    <tr key={r.rule}>
                      <th scope="row">{r.rule}</th>
                      <td>{r.design}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figure className={styles.evidence}>
              <div className={styles.evidenceGrid}>
                {rules.evidence.map((m, i) => (
                  <Shot key={m.id} media={m} delay={i * 80} label={m.title} className={styles.paperShot} />
                ))}
              </div>
              <figcaption className={styles.caption}>{rules.evidenceCaption}</figcaption>
            </figure>
            <section className={styles.compare} aria-labelledby="lb-compare">
              <Reveal className={styles.sideText}>
                <h3 id="lb-compare" className={styles.subheading}>
                  {rules.compare.title}
                </h3>
                <p className={styles.text}>{rules.compare.text}</p>
              </Reveal>
              <Shot media={rules.compare.media} className={styles.paperShot} />
            </section>
          </Container>
        </CaseSection>

        {/* 08 — Pricing transparency */}
        <CaseSection tone="paper" labelledBy="lb-pricing" className={styles.joined}>
          <CaseGridLines region={{ right: 0, top: 2, width: 3, height: 9 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="lb-pricing" label={pricing.label} heading={pricing.heading} body={pricing.body} />
            <div className={styles.cartPair}>
              <Shot media={pricing.web.before} label={t("Web, version 1")} className={styles.paperShot} />
              <div className={styles.v2}>
                <p className={styles.shotLabel}>
                  {t("Web, version 2")}{' '}<span className={styles.tag}>{t("Implemented")}</span>
                </p>
                <div className={styles.taxPair}>
                  <Shot media={pricing.web.withValue} label={t("Taxes with their value")} className={styles.paperShot} />
                  <Shot media={pricing.web.withNote} label={t("Total with a note")} className={styles.paperShot} delay={120} />
                </div>
              </div>
            </div>

            <Reveal className={cx(styles.sideText, styles.taxText)}>
              <h3 id="lb-taxes" className={styles.subheading}>
                {t("Showing taxes: a hypothesis")}
              </h3>
              <p className={styles.hypothesisPt}>“{pricing.taxes.hypothesis.en}”</p>
              <p className={styles.caption}>{pricing.taxes.note}</p>
            </Reveal>

            <ul className={styles.conditions} aria-label={t("Three ways to show payment conditions")}>
              {pricing.conditions.map((c) => (
                <li key={c.title}>
                  <span className={styles.conditionPt}>{c.title}</span>
                  <span className={styles.conditionEn}>{c.en}</span>
                  <span className={styles.conditionEx}>{c.example}</span>
                </li>
              ))}
            </ul>

            <div className={styles.cartPair}>
              <Shot media={pricing.app.before} label={t("App, version 1")} className={styles.paperShot} />
              <Shot
                media={pricing.app.after}
                label={
                  <>
                    {t("App, version 2")}{' '}<span className={styles.tag}>{t("Implemented")}</span>
                  </>
                }
                className={styles.paperShot}
                delay={120}
              />
            </div>
            <p className={cx(styles.caption, styles.centerCaption)}>{pricing.app.note}</p>

            <div className={styles.flowRow}>
              <Shot media={pricing.flow} label={t("The booking on mobile")} className={styles.paperShot} />
              <div className={styles.failed}>
                <Shot media={pricing.failed} label={t("Payment failed")} className={styles.paperShot} />
                <p className={styles.text}>{pricing.failedText}</p>
              </div>
            </div>
          </Container>
        </CaseSection>

        {/* 09 — Implementation & outcomes */}
        <CaseSection tone="base" labelledBy="lb-outcomes">
          <Container className={caseStyles.stack}>
            <header className={cx(caseStyles.column, styles.intro)}>
              <p className={caseStyles.columnLabel}>{outcomes.label}</p>
              <EditorialHeading id="lb-outcomes" text={outcomes.heading} className={caseStyles.columnHeading} />
            </header>
            <div className={styles.levels}>
              {outcomes.levels.map((level) => (
                <Reveal key={level.title} className={styles.level}>
                  <h3 className={styles.levelTitle}>{level.title}</h3>
                  <ul>
                    {level.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <ul className={styles.collaboration}>
              {outcomes.collaboration.map((c) => (
                <li key={c.who}>
                  <p className={styles.collabWho}>
                    {'href' in c && c.href ? (
                      <a href={c.href} target="_blank" rel="noreferrer" className={styles.collabLink}>
                        {c.who} <span aria-hidden="true">↗</span>
                        <span className={styles.srOnly}>{' '}{t("on LinkedIn (opens in a new tab)")}</span>
                      </a>
                    ) : (
                      c.who
                    )}
                    <span>{c.role}</span>
                  </p>
                  <p>{c.text}</p>
                </li>
              ))}
            </ul>
            <section className={styles.shipped} aria-labelledby="lb-shipped">
              <h3 id="lb-shipped" className={styles.subheading}>
                {outcomes.shipped.heading}
              </h3>
              <ul className={styles.shippedList}>
                {outcomes.shipped.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.note}>{outcomes.note}</p>
            </section>
          </Container>
        </CaseSection>

        {/* Credits */}
        <CaseSection tone="base" labelledBy="lb-credits" className={styles.joined}>
          <Container>
            <div className={styles.credits}>
              <CaseCredits id="lb-credits" label={credits.label} items={credits.items} statement={credits.statement} link={credits.link} next={credits.next} />
              <p className={styles.managerLink}>
                <a href={credits.manager.href} target="_blank" rel="noreferrer">
                  {credits.manager.label} <span aria-hidden="true">↗</span>
                  <span className={styles.srOnly}>{' '}{t("(opens in a new tab)")}</span>
                </a>
              </p>
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}
