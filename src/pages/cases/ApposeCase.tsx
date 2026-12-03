import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { TextLink } from '../../components/primitives/TextLink';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseSwatches, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure, Zoomable } from '../../components/case/CaseMedia';
import { CaseCredits } from '../../components/case/CaseCredits';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import { ApposeConstruction, ApposePeopleTechnology, ApposeTypes } from './ApposeArt';
import { BeforeAfter, NearBlack, ReadingPanel, SupportColours } from './ApposeUi';

const UI_LIVE = [SupportColours, BeforeAfter, NearBlack, ReadingPanel];
import { apposeTheme, colour, credits, inUse, logo, project, reflections, shades, symbol, system, ui } from '../../content/cases/appose';
import caseStyles from '../../components/case/Case.module.css';
import motionStyles from '../../components/case/CaseMotion.module.css';
import styles from './ApposeCase.module.css';
import { t } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Appose — an in-house brand evolution: the existing symbol refined, a new colour chosen in the
 * product's context, and the identity carried into the interface, the website and marketing.
 * Built on the shared case system and FROSA_DESIGN_SYSTEM.md; Appose's near-black, indigo purple
 * and white set the atmosphere.
 */
export function ApposeCase() {
  usePageTitle(project.title);

  return (
    <CaseTheme theme={apposeTheme}>
      <div className={styles.page}>
        {/* 01 — The evolved identity */}
        <CaseSection tone="base" labelledBy="case-title" className={cx(caseStyles.hero, styles.grain)}>
          {/* the logo, alive: the rings turn into place, the dashes follow, the wordmark wipes in */}
          <div className={styles.stage}>
            <img src="/work/appose/logo-animated.svg" alt={t("The Appose logo: a purple circular symbol of broken rings beside the wordmark “appose”.")} className={styles.stageLogo} />
            <p className={styles.stageLine}>{t("Unlock full workforce potential")}</p>
          </div>
          <Container>
            <div className={cx(caseStyles.column, caseStyles.columnWide, caseStyles.heroColumn)}>
              <DisplayHeading as="h1" id="case-title" text={project.title} className={caseStyles.heroTitle} />
              <p className={styles.subtitle}>{project.subtitle}</p>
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
                  {project.disciplines.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={400} className={styles.live}>
                <TextLink href={project.link.href} className={styles.liveLink}>
                  {project.link.label} <span aria-hidden="true">↗</span>
                  <span className={styles.srOnly}>{' '}{t("(opens in a new tab)")}</span>
                </TextLink>
              </Reveal>
            </div>
            <div className={cx(caseStyles.column, styles.lead)}>
              <EditorialHeading text={project.headline} className={cx(caseStyles.columnHeading, styles.headline)} />
              <Reveal className={caseStyles.columnBody}>
                <BodyText dropCap>{project.body}</BodyText>
              </Reveal>
            </div>
          </Container>
        </CaseSection>

        {/* 02 — A familiar symbol, a new direction: the original logo beside the evolved one */}
        <CaseSection tone="paper" labelledBy="ap-symbol">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 8 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 8, width: 4, height: 3 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 4, height: 9 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 2, height: 6 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-symbol" label={symbol.label} heading={symbol.heading} body={symbol.body} />
            <div className={styles.logos}>
              {[symbol.before, symbol.after].map((m, i) => (
                <Reveal as="figure" key={m.id} delay={i * 120} className={styles.logoFrame}>
                  <span className={styles.logoTag}>{i === 0 ? 'Before' : 'After'}</span>
                  <img src={m.src} {...responsive(m.src)} alt={m.alt} loading="lazy" decoding="async" style={{ aspectRatio: m.aspectRatio } as CSSProperties} />
                  <figcaption className={caseStyles.caption}>{m.caption}</figcaption>
                </Reveal>
              ))}
            </div>
            <section className={styles.narrow} aria-label={symbol.changesLabel}>
              <p className={styles.blockLabel}>{symbol.changesLabel}</p>
              <ul className={styles.changes}>
                {symbol.changes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          </Container>
        </CaseSection>

        {/* 03 — Finding the right colour: five directions on the same product screen */}
        <CaseSection tone="base" labelledBy="ap-colour" className={styles.grain}>
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-colour" label={colour.label} heading={colour.heading} body={colour.body}>
              <figure className={cx(styles.quote, caseStyles.highlight)}>
                <blockquote>“{colour.quote}”</blockquote>
                <figcaption className={caseStyles.caption}>{colour.quoteLabel}</figcaption>
              </figure>
            </CaseIntro>
            <div className={styles.wide}>
              <p className={styles.blockLabel}>{colour.switchLabel}</p>
              <ColourSwitch />
              <p className={cx(caseStyles.caption, styles.noteGap)}>
                {colour.switchNote} {colour.note}
              </p>
            </div>
            <figure className={styles.concept}>
              <p className={styles.blockLabel}>{colour.conceptLabel}</p>
              <ApposePeopleTechnology />
              <ApposeTypes />
              <figcaption className={caseStyles.caption}>{colour.conceptCaption}</figcaption>
            </figure>
          </Container>
        </CaseSection>

        {/* 04 — Testing shades of purple: the comparison, large */}
        <CaseSection tone="paper" labelledBy="ap-shades">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 8 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 8, width: 4, height: 3 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 4, height: 9 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 2, height: 6 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-shades" label={shades.label} heading={shades.heading} body={shades.body} />
          </Container>
          {/* the board, rebuilt in code at the column's width: the same shades on black, then on
              white; the chosen one is outlined */}
          <Reveal as="figure" className={styles.shades}>
            <div role="img" aria-label={shades.media.alt} className={styles.shadeBoard}>
            {(['dark', 'light'] as const).map((ground) => (
              <div key={ground} className={styles.shadePanel} data-ground={ground}>
                {shades.tested.map((hex, i) => (
                  <span
                    key={`${hex}-${i}`}
                    className={styles.shade}
                    data-chosen={hex === shades.chosen.hex ? 'true' : undefined}
                    style={{ background: hex } as CSSProperties}
                  />
                ))}
              </div>
            ))}
            </div>
          </Reveal>
          <Container>
            <div className={styles.chosenShade}>
              <span className={styles.chip} aria-hidden="true" />
              <span>
                <strong>{shades.chosen.name}</strong> {shades.chosen.hex}
              </span>
            </div>
          </Container>
        </CaseSection>

        {/* 05 — Refining the logo: the steps, then the identity board */}
        <CaseSection tone="base" labelledBy="ap-logo" className={styles.grain}>
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-logo" label={logo.label} heading={logo.heading} body={logo.body} />
            <ApposeConstruction label={logo.constructionLabel} />
            <div className={styles.iterations}>
              <CaseFigure media={logo.iterations} className={styles.flat} />
            </div>
            <div className={styles.wide}>
              <CaseFigure media={logo.board} className={styles.flat} />
            </div>
          </Container>
        </CaseSection>

        {/* 06 — Colour in the interface: four proposals, then the screens */}
        <CaseSection tone="paper" labelledBy="ap-ui">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 8 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 8, width: 4, height: 3 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 4, height: 9 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 2, height: 6 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-ui" label={ui.label} heading={ui.heading} body={ui.body} />
            <ol className={styles.decisions}>
              {ui.decisions.map((d, i) => (
                <Reveal as="li" key={d.title} className={styles.decision}>
                  <div className={styles.decisionText}>
                    <span className={styles.decisionNo}>{String(i + 1).padStart(2, '0')}</span>
                    <h3 className={styles.subTitle}>{d.title}</h3>
                    <p className={styles.subText}>{d.text}</p>
                  </div>
                  <div className={styles.decisionMedia}>{(() => {
                    const Live = UI_LIVE[i];
                    return <Live />;
                  })()}</div>
                </Reveal>
              ))}
            </ol>
            <section className={styles.wide} aria-label={ui.screensLabel}>
              <p className={styles.blockLabel}>{ui.screensLabel}</p>
              <div className={styles.screens}>
                {ui.screens.map((m, i) => (
                  <CaseFigure key={m.id} media={m} delay={(i % 2) * 90} className={styles.flat} />
                ))}
              </div>
              <p className={cx(caseStyles.caption, styles.noteGap)}>{ui.screensNote}</p>
            </section>
          </Container>
        </CaseSection>

        {/* 07 — Building the visual system: a curated part of the guidelines */}
        <CaseSection tone="base" labelledBy="ap-system" className={styles.grain}>
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-system" label={system.label} heading={system.heading} body={system.body} />
            <div className={styles.wide}>
              <CaseSwatches label={t("Colour")} groups={system.palette} />
            </div>
            <div className={styles.wide}>
              <CaseFigure media={system.variations} className={styles.flat} />
            </div>
            <div className={cx(styles.wide, styles.pair)}>
              <CaseFigure media={system.scales} className={styles.flat} />
              <CaseFigure media={system.graphics} delay={90} className={styles.flat} />
            </div>
            <div className={styles.wide}>
              <CaseFigure media={system.favicon} className={styles.flat} />
            </div>
            <div className={styles.wide}>
              <CaseFigure media={system.usage} className={styles.flat} />
            </div>
          </Container>
        </CaseSection>

        {/* 08 — The identity in use: website (with Asem H.), web assets, marketing */}
        <CaseSection tone="paper" labelledBy="ap-use">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 8 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 8, width: 4, height: 3 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 4, height: 9 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 2, height: 6 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="ap-use" label={inUse.label} heading={inUse.heading} />
            <section className={styles.wide} aria-labelledby="ap-web">
              <div className={styles.subhead}>
                <h3 id="ap-web" className={styles.subTitle}>
                  {inUse.websiteLabel}
                </h3>
                <p className={styles.subText}>
                  {inUse.websiteText}{' '}
                  <TextLink href={inUse.collaborator.href} className={styles.inlineLink}>
                    {inUse.collaborator.name}{' '}{t("on LinkedIn")}{' '}<span aria-hidden="true">↗</span>
                    <span className={styles.srOnly}>{' '}{t("(opens in a new tab)")}</span>
                  </TextLink>
                </p>
              </div>
              <CaseScrollShot media={inUse.website} ratio="1600 / 1000" hint={t("The home page. Scroll inside to see it all.")} />
              {/* the note on the left, the live site on the right */}
              <div className={styles.siteFoot}>
                <p className={cx(caseStyles.caption, styles.noteGap)}>{inUse.websiteNote}</p>
                <TextLink href={project.link.href} className={cx(styles.liveLink, styles.siteLink)}>
                  {project.link.label} <span aria-hidden="true">↗</span>
                  <span className={styles.srOnly}>{' '}{t("(opens in a new tab)")}</span>
                </TextLink>
              </div>
            </section>
            <section className={styles.wide} aria-labelledby="ap-marketing">
              <div className={styles.subhead}>
                <h3 id="ap-marketing" className={styles.subTitle}>
                  {inUse.marketingLabel}
                </h3>
                <p className={styles.subText}>{inUse.marketingText}</p>
              </div>
              <ul className={styles.posts}>
                {inUse.posts.map((m) => (
                  <li key={m.id}>
                    <Zoomable media={m}>
                      <img src={m.src} {...responsive(m.src)} alt={m.alt} loading="lazy" decoding="async" style={{ aspectRatio: m.aspectRatio } as CSSProperties} />
                    </Zoomable>
                  </li>
                ))}
              </ul>
            </section>
          </Container>
        </CaseSection>

        {/* 09 — Reflections */}
        <CaseSection tone="base" labelledBy="ap-reflections" className={styles.grain}>
          <Container>
            <CaseIntro id="ap-reflections" label={reflections.label} heading={reflections.heading} body={reflections.body} />
          </Container>
        </CaseSection>

        {/* 10 — Credits */}
        <CaseSection tone="base" labelledBy="ap-credits" className={styles.grain}>
          <Container>
            <div className={styles.credits}>
              <CaseCredits id="ap-credits" label={credits.label} items={credits.items} statement={credits.statement} link={credits.link} next={credits.next} />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}

/** The five colours, one at a time: the same product screen, with the pros and cons from the exploration. */
function ColourSwitch() {
  const options = colour.options;
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const move = (to: number) => {
    const n = (to + options.length) % options.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  const o = options[active];
  return (
    <div className={motionStyles.switch}>
      <div role="tablist" aria-label={colour.switchLabel} className={motionStyles.switchTabs}>
        {options.map((c, i) => (
          <button
            key={c.name}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={cx(motionStyles.switchTab, i === active && motionStyles.switchTabActive)}
            onClick={() => setActive(i)}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key === 'ArrowRight') move(i + 1);
              if (e.key === 'ArrowLeft') move(i - 1);
            }}
          >
            {c.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className={styles.colourPanel}>
        <img key={o.media.id} src={o.media.src} {...responsive(o.media.src)} alt={o.media.alt} decoding="async" className={styles.colourImage} style={{ aspectRatio: o.media.aspectRatio } as CSSProperties} />
        <dl key={o.name} className={styles.proscons}>
          <div>
            <dt>{t("Pros")}</dt>
            {o.pros.map((p) => (
              <dd key={p}>{p}</dd>
            ))}
          </div>
          <div>
            <dt>{t("Cons")}</dt>
            {o.cons.map((p) => (
              <dd key={p}>{p}</dd>
            ))}
          </div>
        </dl>
      </div>
    </div>
  );
}
