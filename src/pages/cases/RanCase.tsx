import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { Surface } from '../../components/primitives/Section';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure, Zoomable } from '../../components/case/CaseMedia';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import { CaseSwitch, ScrollDrift } from '../../components/case/CaseMotion';
import { CaseCredits } from '../../components/case/CaseCredits';
import { CaseDownload } from '../../components/case/CaseDownload';
import { brief, concepts, credits, identity, inUse, project, ranFonts, ranTheme, reflections, study, website } from '../../content/cases/ran';
import caseStyles from '../../components/case/Case.module.css';
import motionStyles from '../../components/case/CaseMotion.module.css';
import styles from './RanCase.module.css';
import { t, tf } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Rån — brand identity and website, a freelance collaboration (with Ayswarrya G.) for the same
 * clients as Arctic Arena. Built on the shared case system and FROSA_DESIGN_SYSTEM.md. The story
 * follows the real process: questionnaire → grouped references → four concepts → the chosen
 * second concept refined into four hand-drawn logos → the website.
 */
export function RanCase() {
  usePageTitle(project.title);

  // Rån's fonts (Aladin, Quicksand), for the type specimens on this page only
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = ranFonts;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  return (
    <CaseTheme theme={ranTheme}>
      <div className={styles.page}>
        {/* 01 — Rån: the Sea Salts header from the website, alive — the goddess swims, kelp sways, the wordmark writes itself in */}
        <CaseSection tone="base" labelledBy="case-title" className={caseStyles.hero}>
          <div className={styles.header}>
            <img src={project.header.background.src} {...responsive(project.header.background.src)} alt="" className={styles.headerLayer} />
            <img src={project.header.illustration.src} {...responsive(project.header.illustration.src)} alt="" className={cx(styles.headerLayer, styles.headerGoddess)} />
            <img src={project.header.wordmark.src} {...responsive(project.header.wordmark.src)} alt={project.header.wordmark.alt} className={cx(styles.headerLayer, styles.headerWordmark)} />
          </div>
          <CaseGridLines region={{ right: 0, bottom: 4, width: 3, height: 15 }} hideBelow="desktop" />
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
                  {project.disciplines.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Reveal>
              <p className={styles.siteNote}>{project.siteNote}</p>
              <Reveal delay={400}>
                <CaseDownload href="/work/ran/ran-brand-guidelines.pdf" note={t("Brand guidelines, PDF, 10 MB")} />
              </Reveal>
            </div>
            <div className={cx(caseStyles.column, styles.lead)}>
              <EditorialHeading text={project.headline} className={cx(caseStyles.columnHeading, styles.headline)} />
              <Reveal className={caseStyles.columnBody}>
                <BodyText dropCap>{project.body}</BodyText>
              </Reveal>
            </div>
          </Container>
          {/* the Seaweed logo, alive, on the kelp photo from the website: the goddess and her whale drift, the wordmark writes itself in */}
          <div className={styles.stage}>
            <img src={project.hero.backdrop.src} {...responsive(project.hero.backdrop.src)} alt={project.hero.backdrop.alt} className={styles.backdrop} />
            <div className={styles.logo} role="img" aria-label={project.hero.wordmark.alt}>
              <img src={project.hero.illustration.src} {...responsive(project.hero.illustration.src)} alt="" className={styles.logoIllustration} />
              <img src={project.hero.wordmark.src} {...responsive(project.hero.wordmark.src)} alt="" className={styles.logoWordmark} />
            </div>
          </div>
        </CaseSection>

        {/* 02 — The brief: the questionnaire, in the client's words */}
        <CaseSection tone="paper" labelledBy="rn-brief">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 12 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 12, width: 4, height: 7 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 5, height: 17 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 5, width: 2, height: 9 }} hideBelow="desktop" />
          <Container>
            <CaseIntro id="rn-brief" label={brief.label} heading={brief.heading} body={brief.body}>
              <div className={styles.answers}>
                <p className={styles.blockLabel}>{brief.answersLabel}</p>
                {brief.answers.map((item) => (
                  <figure key={item.q} className={styles.answer}>
                    <figcaption>{item.q}</figcaption>
                    <blockquote>“{item.a}”</blockquote>
                  </figure>
                ))}
              </div>
            </CaseIntro>
          </Container>
        </CaseSection>

        {/* 03 — Finding a direction: the grouped references of the Initial Study */}
        <CaseSection tone="paper" grid labelledBy="rn-study">
          <Container className={caseStyles.stack}>
            <Surface snap className={caseStyles.paperSheet}>
              <CaseIntro id="rn-study" label={study.label} heading={study.heading} body={study.body} />
            </Surface>
            <Surface snap className={cx(caseStyles.paperBlock, styles.sheet)}>
              <StudySwitch />
              <p className={caseStyles.caption}>{study.note}</p>
            </Surface>
          </Container>
        </CaseSection>

        {/* 04 — Four concepts: compare them, then the chosen one in detail */}
        <CaseSection tone="base" labelledBy="rn-concepts">
          <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="rn-concepts" label={concepts.label} heading={concepts.heading} body={concepts.body}>
              <figure className={cx(styles.quote, caseStyles.highlight)}>
                <blockquote>“{concepts.quote}”</blockquote>
                <figcaption className={caseStyles.caption}>{concepts.quoteLabel}</figcaption>
              </figure>
            </CaseIntro>
            <div className={styles.wide}>
              <CaseSwitch label={t("The four logo concepts")} options={concepts.options} />
              <p className={cx(caseStyles.caption, styles.chosenNote)}>{concepts.selectedNote}</p>
            </div>
            <section className={styles.chosen} aria-labelledby="rn-chosen">
              <div className={styles.subhead}>
                <h3 id="rn-chosen" className={styles.subTitle}>
                  {concepts.chosen.title}
                </h3>
                <p className={styles.subText}>{concepts.chosen.text}</p>
              </div>
              <div className={styles.slides}>
                {concepts.chosen.slides.map((media) => (
                  <CaseFigure key={media.id} media={media} className={styles.slide} />
                ))}
              </div>
            </section>
          </Container>
        </CaseSection>

        {/* 05 — Refining the identity: sketches, the illustration, four logos, colour and type */}
        <CaseSection tone="paper" labelledBy="rn-identity">
          <Container className={caseStyles.stack}>
            <CaseIntro id="rn-identity" label={identity.label} heading={identity.heading} body={identity.body}>
              <figure className={cx(styles.quoteLight, caseStyles.highlight)}>
                <blockquote>“{identity.guideQuote}”</blockquote>
                <figcaption className={caseStyles.caption}>{identity.guideLabel}</figcaption>
              </figure>
            </CaseIntro>
            <div className={styles.process}>
              <CaseFigure media={identity.sketches} className={styles.flat} />
              <ScrollDrift amount={32}>
                <CaseFigure media={identity.illustration} delay={90} className={styles.flat} />
              </ScrollDrift>
            </div>
            <section className={styles.family} aria-label={identity.logosLabel}>
              <p className={styles.blockLabel}>{identity.logosLabel}</p>
              <ul className={styles.logos}>
                {identity.logos.map((media) => (
                  <li key={media.id}>
                    <img src={media.src} {...responsive(media.src)} alt={media.alt} loading="lazy" decoding="async" style={{ aspectRatio: media.aspectRatio } as CSSProperties} />
                    <span>{media.caption}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className={styles.system}>
              <div>
                <p className={styles.blockLabel}>{t("Colour")}</p>
                <ul className={styles.palette} aria-label={t("Rån colours")}>
                  {identity.palette.map((c) => (
                    <li key={c.name}>
                      <span className={styles.chip} style={{ background: c.hex }} />
                      <span className={styles.chipName}>{c.name}</span>
                      <span className={styles.chipHex}>
                        {c.hex} · {c.role}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className={caseStyles.caption}>{identity.paletteNote}</p>
              </div>
              <div>
                <p className={styles.blockLabel}>{t("Type")}</p>
                <ul className={styles.type}>
                  {identity.type.map((t) => (
                    <li key={t.name}>
                      <span className={styles.typeSample} style={{ fontFamily: t.family }}>
                        {t.sample}
                      </span>
                      <span className={styles.chipName}>{t.name}</span>
                      <span className={styles.chipHex}>{t.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Container>
        </CaseSection>

        {/* 06 — Designing the website: sitemap, then the final pages, large */}
        <CaseSection tone="base" labelledBy="rn-website">
          <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="rn-website" label={website.label} heading={website.heading} body={website.body} />
            <Sitemap />
          </Container>
          {/* the home page, edge to edge: scroll inside it */}
          <div className={styles.giant}>
            <CaseScrollShot media={website.home} ratio="1440 / 860" hint={t("The home page — scroll inside to see it all.")} />
          </div>
          <Container className={caseStyles.stack}>
            <div className={styles.pageWide}>
              <CaseScrollShot media={website.area} ratio="1400 / 900" hint={t("A business area page — every area shares this structure.")} />
            </div>
            <figure className={styles.phones}>
              <p className={styles.blockLabelOnDark}>{website.mobileLabel}</p>
              <ul className={styles.phoneRow} tabIndex={0} aria-label={t("The website on phones, scroll sideways")}>
                {website.mobile.map((media) => (
                  <li key={media.id}>
                    <Zoomable media={media}><img src={media.src} {...responsive(media.src)} alt={media.alt} loading="lazy" decoding="async" style={{ aspectRatio: media.aspectRatio } as CSSProperties} /></Zoomable>
                  </li>
                ))}
              </ul>
              <figcaption className={caseStyles.caption}>{website.mobileNote}</figcaption>
            </figure>
            <p className={cx(caseStyles.caption, styles.photoNote)}>{website.photoNote}</p>
          </Container>
        </CaseSection>

        {/* 07 — Brand in use */}
        <CaseSection tone="paper" labelledBy="rn-use">
          <Container className={caseStyles.stack}>
            <CaseIntro id="rn-use" label={inUse.label} heading={inUse.heading} body={inUse.body} />
            <div className={styles.useGrid}>
              {inUse.items.map((media, i) => (
                <CaseFigure key={media.id} media={media} delay={(i % 2) * 90} className={cx(styles.flat, styles[`use${i}`])} />
              ))}
            </div>
          </Container>
        </CaseSection>

        {/* 08 — Reflections */}
        <CaseSection tone="base" labelledBy="rn-reflections">
          <Container>
            <CaseIntro id="rn-reflections" label={reflections.label} heading={reflections.heading} body={reflections.body} />
          </Container>
        </CaseSection>

        {/* 09 — Credits */}
        <CaseSection tone="base" labelledBy="rn-credits">
          <Container>
            <div className={styles.credits}>
              <CaseCredits id="rn-credits" label={credits.label} items={credits.items} statement={credits.statement} link={credits.link} next={credits.next} />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}

/** The sitemap as text: the homepage, its sections, and four business areas sharing one structure. */
function Sitemap() {
  const { sitemap } = website;
  return (
    <figure className={styles.sitemap}>
      <p className={styles.blockLabelOnDark}>{sitemap.title}</p>
      <div className={styles.tree}>
        <div className={styles.homeNode}>
          <span className={styles.node}>{sitemap.root}</span>
          <ul className={styles.homeList}>
            {sitemap.home.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <ul className={styles.areas}>
          {sitemap.areas.map((area) => (
            <li key={area}>
              <span className={cx(styles.node, styles.areaNode)}>{area}</span>
              <ul className={styles.areaList}>
                {sitemap.areaPages.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className={caseStyles.caption}>{sitemap.caption}</figcaption>
    </figure>
  );
}

/** The Initial Study, one group at a time: the slide's text as live text, beside its collage of references. */
function StudySwitch() {
  const [active, setActive] = useState(0);
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const move = (to: number) => {
    const n = (to + study.groups.length) % study.groups.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  const g = study.groups[active];
  return (
    <div className={motionStyles.switch}>
      <div role="tablist" aria-label={t("Reference groups")} className={motionStyles.switchTabs}>
        {study.groups.map((o, i) => (
          <button
            key={o.name}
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
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') move(i + 1);
              if (e.key === 'ArrowLeft') move(i - 1);
            }}
          >
            {o.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className={styles.studyPanel}>
        <div key={g.name} className={styles.studyText}>
          <h3 className={styles.subTitle}>{g.title}</h3>
          <p className={styles.subText}>{g.body}</p>
          {g.similarities && (
            <div className={styles.studyPoint}>
              <p className={styles.studyLabel}>{t("Similarities")}</p>
              <p className={styles.subText}>{g.similarities}</p>
            </div>
          )}
          {g.differences && (
            <div className={styles.studyPoint}>
              <p className={styles.studyLabel}>{t("Differences")}</p>
              <p className={styles.subText}>{g.differences}</p>
            </div>
          )}
          {g.colours.length > 0 && (
            <div className={styles.studyPoint}>
              <p className={styles.studyLabel}>{t("Main colours")}</p>
              <ul className={styles.swatches} aria-label={tf('Main colours: {list}', { list: g.colours.join(', ') })}>
                {g.colours.map((c, i) => (
                  <li key={`${c}-${i}`} style={{ background: c }} />
                ))}
              </ul>
            </div>
          )}
        </div>
        <Zoomable media={g.media}><img key={g.media.id} src={g.media.src} {...responsive(g.media.src)} alt={g.media.alt} decoding="async" className={styles.studyImage} style={{ aspectRatio: g.media.aspectRatio } as CSSProperties} /></Zoomable>
      </div>
    </div>
  );
}
