import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { Surface } from '../../components/primitives/Section';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure } from '../../components/case/CaseMedia';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import { CaseCredits } from '../../components/case/CaseCredits';
import { cart, caseCredits, checkout, credits, existing, guawTheme, pages, project, repeat, selection, visual, decisionPath, type CaseOutcome } from '../../content/cases/guaw';
import { GuawRepeatExplorer } from './GuawRepeatExplorer';
import { BeforeAfter, ZoomFigure } from './GuawParts';
import caseStyles from '../../components/case/Case.module.css';
import styles from './GuawCase.module.css';
import { t } from '../../i18n/translate';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Guaw: e-commerce UX/UI for an online pet store. Built on the shared case system
 * (FROSA_DESIGN_SYSTEM.md, Arctic Arena as reference). The story runs from the store as it was,
 * through the purchase decisions (size, subscription, cart, checkout), to the visual language
 * and the product page. Options confirmed as implemented carry an "Implemented" tag; the rest are
 * presented as explorations (docs/guaw-development-note.md).
 */
export function GuawCase() {
  usePageTitle(project.title);

  return (
    <CaseTheme theme={guawTheme}>
      <div className={styles.page}>
        {/* Hero: the product page on desktop, the phone in front of it, then the title and lead */}
        <CaseSection tone="base" labelledBy="case-title" className={caseStyles.hero}>
          <div className={styles.stage}>
            <div className={styles.heroScreens}>
              <CaseFigure media={project.heroDesktop} reveal={false} priority hideCaption className={styles.screen} />
              <CaseFigure media={project.heroMobile} reveal={false} priority hideCaption className={cx(styles.phoneShot, styles.heroPhone)} />
            </div>
          </div>
          <CaseGridLines region={{ right: 0, top: 24, width: 3, height: 12 }} hideBelow="desktop" />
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

        {/* 01 — The store as it was */}
        <CaseSection tone="paper" labelledBy="gw-existing">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 11 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 11, width: 4, height: 6 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 3, width: 4, height: 14 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 6, width: 2, height: 7 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="gw-existing" label={existing.label} heading={existing.heading} body={existing.body} />
            <figure className={styles.existing}>
              <CaseScrollShot media={existing.home} ratio="1600 / 1000" />
              <figcaption className={caseStyles.caption}>{existing.caption}</figcaption>
            </figure>
          </Container>
        </CaseSection>

        {/* 02 — Sizes and prices */}
        <CaseSection tone="base" labelledBy="gw-selection">
          <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="gw-selection" label={selection.label} heading={selection.heading} body={selection.body} />
            <div className={styles.twoUp}>
              {selection.options.map((option, i) => (
                <article key={option.name} className={styles.option} aria-labelledby={`gw-format-${i}`}>
                  <p className={styles.optionLabel}>
                    {option.name}
                    {option.implemented && <span className={styles.implementedTag}>{t("Implemented")}</span>}
                  </p>
                  <CaseFigure media={option.media} delay={i * 120} className={styles.screen} />
                  <h3 id={`gw-format-${i}`} className={styles.optionTitle}>
                    {option.title}
                  </h3>
                  <p className={styles.optionText}>{option.text}</p>
                </article>
              ))}
            </div>

            <Outcome outcome={selection.outcome} />

            <BeforeAfter
              id="gw-mobile-pdp"
              heading={selection.mobile.heading}
              text={selection.mobile.text}
              differences={selection.mobile.differences}
              before={selection.mobile.before}
              after={selection.mobile.after}
              caption={selection.mobile.caption}
            />
          </Container>
        </CaseSection>

        {/* 03 — Guaw & Repeat: the three approaches, explorable */}
        <CaseSection tone="paper" grid labelledBy="gw-repeat">
          <Container className={caseStyles.stack}>
            <Surface snap className={styles.block}>
              <CaseIntro className={styles.intro} id="gw-repeat" label={repeat.label} heading={repeat.heading} body={repeat.body} />
            </Surface>
            <Surface snap className={styles.explorerSheet}>
              <GuawRepeatExplorer options={repeat.options} outcome={repeat.outcome} label={t("Guaw & Repeat explorations")} />
              <p className={cx(caseStyles.caption, styles.explorerCaption)}>{repeat.caption}</p>
            </Surface>
          </Container>
        </CaseSection>

        {/* 04 — The cart */}
        <CaseSection tone="base" labelledBy="gw-cart">
          <CaseGridLines region={{ right: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="gw-cart" label={cart.label} heading={cart.heading} body={cart.body} />
            <figure className={styles.drawersFigure}>
              <div className={styles.drawers}>
                {cart.drawers.map((drawer, i) => (
                  <div key={drawer.title} className={styles.drawer}>
                    <ZoomFigure media={drawer.media} delay={i * 100} className={styles.screenZoom} />
                    <p className={styles.drawerTitle}>
                      {drawer.title}
                      {drawer.implemented && <span className={styles.implementedTag}>{t("Implemented")}</span>}
                    </p>
                  </div>
                ))}
              </div>
              <figcaption className={caseStyles.caption}>{cart.caption}</figcaption>
            </figure>
            <Outcome outcome={cart.outcome} />
          </Container>
        </CaseSection>

        {/* 05 — Login, account or guest */}
        <CaseSection tone="paper" labelledBy="gw-checkout">
          <CaseGridLines region={{ left: 0, top: 2, width: 3, height: 9 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 0, width: 3, height: 6 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="gw-checkout" label={checkout.label} heading={checkout.heading} body={checkout.body} />
            {checkout.options.map((option, i) => (
              <section key={option.name} className={styles.checkoutOption} aria-labelledby={`gw-checkout-${i}`}>
                <Reveal className={styles.checkoutText}>
                  <p className={styles.optionLabel}>
                    {option.name}
                    {option.implemented && <span className={styles.implementedTag}>{t("Implemented")}</span>}
                  </p>
                  <h3 id={`gw-checkout-${i}`} className={styles.subheading}>
                    {option.title}
                  </h3>
                  <p>{option.text}</p>
                  <p className={styles.tradeOff}>
                    <span className={styles.tradeOffLabel}>{t("Trade-off")}</span>
                    {option.tradeOff}
                  </p>
                </Reveal>
                <div className={styles.checkoutScreens}>
                  {option.main && <CaseFigure media={option.main} className={cx(styles.screen, styles.paperScreen)} />}
                  <div className={styles.twoUp}>
                    {option.variants.map((media, j) => (
                      <CaseFigure key={media.id} media={media} delay={j * 120} className={cx(styles.screen, styles.paperScreen)} />
                    ))}
                  </div>
                </div>
              </section>
            ))}
            <Outcome outcome={checkout.outcome} tone="paper" />
          </Container>
        </CaseSection>

        {/* 06 — The visual language across the shop */}
        <CaseSection tone="base" labelledBy="gw-visual">
          <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="gw-visual" label={visual.label} heading={visual.heading} body={visual.body} />

            <BeforeAfter
              id="gw-home"
              heading={visual.home.title}
              text={visual.home.text}
              differences={visual.home.differences}
              before={visual.home.before}
              after={visual.home.after}
              afterTag="Implemented"
              caption={visual.home.caption}
              starts={visual.home.starts}
              variant="scroll"
            />

            <section className={styles.banners} aria-labelledby="gw-banners">
              <Reveal className={styles.sideText}>
                <h3 id="gw-banners" className={styles.subheading}>
                  {visual.banners.title}
                </h3>
                <p>{visual.banners.text}</p>
                <ul className={styles.rules}>
                  {visual.banners.rules.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </Reveal>
              <div className={styles.bannerPair}>
                <div>
                  <p className={styles.optionLabel}>{t("Before")}</p>
                  <CaseFigure media={visual.banners.before} hideCaption className={styles.banner} />
                </div>
                <div>
                  <p className={styles.optionLabel}>
                    {t("After")}{' '}<span className={styles.implementedTag}>{t("Implemented")}</span>
                  </p>
                  <CaseFigure media={visual.banners.after} delay={120} hideCaption className={styles.banner} />
                </div>
              </div>
            </section>

            <figure className={styles.homes}>
              <CaseScrollShot media={visual.homeDesktop} ratio="1600 / 1000" />
              <figcaption className={caseStyles.caption}>{visual.homeCaption}</figcaption>
            </figure>
          </Container>
        </CaseSection>

        {/* 07 — The product page, then the project's scope */}
        <CaseSection tone="paper" labelledBy="gw-pages">
          <CaseGridLines region={{ left: 0, top: 0, width: 3, height: 7 }} hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 4, height: 9 }} strength="faint" hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro className={styles.intro} id="gw-pages" label={pages.label} heading={pages.heading} body={pages.body} />
            <div className={styles.finalScreens}>
              <CaseScrollShot media={pages.desktop} ratio="1600 / 1180" className={styles.finalDesktop} />
              <CaseScrollShot media={pages.mobile} ratio="720 / 1460" className={cx(styles.phoneScroll, styles.finalPhone)} />
            </div>
            <figure className={styles.sheets}>
              <div className={styles.sheetPair}>
                {pages.sheets.map((media, i) => (
                  <CaseFigure key={media.id} media={media} delay={i * 120} hideCaption className={cx(styles.phoneShot, styles.paperScreen)} />
                ))}
              </div>
              <figcaption className={caseStyles.caption}>{pages.sheetsCaption}</figcaption>
            </figure>
            <Closing />
          </Container>
        </CaseSection>

        {/* 08 — Credits */}
        <CaseSection tone="base" labelledBy="gw-credits">
          <Container>
            <div className={styles.credits}>
              <CaseCredits
                id="gw-credits"
                label={caseCredits.label}
                items={caseCredits.items}
                statement={caseCredits.statement}
                logos={caseCredits.logos}
                next={caseCredits.next}
              />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}

/** A chapter's decision, stacked in a narrow column: what was implemented, how, and what it leaves out. */
function Outcome({ outcome, tone = 'dark' }: { outcome: CaseOutcome; tone?: 'dark' | 'paper' }) {
  return (
    <Reveal as="dl" className={cx(styles.outcome, tone === 'paper' && styles.outcomePaper)}>
      <div>
        <dt className={styles.outcomeHead}>
          <span className={styles.implementedTag}>{t("Implemented")}</span>
          <span className={styles.outcomeLabel}>{t(decisionPath)}</span>
        </dt>
        <dd>{outcome.implemented}</dd>
      </div>
      <div>
        <dt className={styles.outcomeLabel}>{t("What it leaves out")}</dt>
        <dd>{outcome.leavesOut}</dd>
      </div>
    </Reveal>
  );
}

/** The closing of the work: what shipped, and what stayed an exploration. */
function Closing() {
  return (
    <section className={styles.closing} aria-label={t("What shipped")}>
      <div className={styles.closingLists}>
        <div>
          <h3 className={styles.closingHeading}>{credits.shipped.heading}</h3>
          <ul className={cx(styles.closingList, styles.shippedList)}>
            {credits.shipped.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={cx(styles.closingHeading, styles.closingHeadingSoft)}>{credits.explored.heading}</h3>
          <ul className={cx(styles.closingList, styles.exploredList)}>
            {credits.explored.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className={styles.closingNote}>{credits.note}</p>
    </section>
  );
}
