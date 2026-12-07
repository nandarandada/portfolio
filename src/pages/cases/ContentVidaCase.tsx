import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { Surface } from '../../components/primitives/Section';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseSwatches, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure, Zoomable } from '../../components/case/CaseMedia';
import { CaseCredits } from '../../components/case/CaseCredits';
import { CaseDownload } from '../../components/case/CaseDownload';
import { TextLink } from '../../components/primitives/TextLink';
import {
  applications,
  brief,
  concepts,
  contentVidaFonts,
  contentVidaTheme,
  credits,
  guidelines,
  identity,
  language,
  project,
  reflections,
  research,
  type Shot,
  type StudyGroup,
} from '../../content/cases/contentVida';
import caseStyles from '../../components/case/Case.module.css';
import motionStyles from '../../components/case/CaseMotion.module.css';
import styles from './ContentVidaCase.module.css';
import { t, tf } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Content Vida — a brand identity for the personal professional brand of Ayswarrya G. Built on
 * the shared case system and FROSA_DESIGN_SYSTEM.md. The story follows the real decks:
 * briefing → Initial Study → four concepts → the chosen portrait → visual system → guidelines.
 * The identity's own colours, Hubballi and its circular graphics give the page its character.
 */
export function ContentVidaCase() {
  usePageTitle(project.title);

  // Hubballi, for the type specimen on this page only
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = contentVidaFonts;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // the hero's stage is Sea Foam: the shared header is drawn in ink on this page
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.headerTone = 'ink';
    return () => {
      delete root.dataset.headerTone;
    };
  }, []);

  return (
    <CaseTheme theme={contentVidaTheme}>
      <div className={styles.page}>
        {/* 01 — Content Vida: the approved portrait logo on Sea Foam, with the brand's pink dots and circular emblem */}
        <CaseSection tone="base" labelledBy="case-title" className={cx(caseStyles.hero, styles.grain)}>
          <div className={styles.stage}>
            <img src={project.hero.dots.src} {...responsive(project.hero.dots.src)} alt="" className={styles.stageDots} />
            <div className={styles.stageLogo}>
              <img src={project.hero.portrait.src} {...responsive(project.hero.portrait.src)} alt={project.hero.portrait.alt} className={styles.stagePortrait} style={{ aspectRatio: project.hero.portrait.aspectRatio } as CSSProperties} />
              <img src={project.hero.emblem.src} {...responsive(project.hero.emblem.src)} alt="" className={styles.stageEmblem} />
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
                <span className={styles.liveNote}>{project.linkNote}</span>
              </Reveal>
              <Reveal delay={500}>
                <CaseDownload href={project.guidelines.href} note={project.guidelines.note} />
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

        {/* 02 — The brief: her business, and the personality she asked for */}
        <CaseSection tone="paper" grid labelledBy="cv-brief">
          <Container>
            <Surface snap className={caseStyles.paperSheet}>
            <CaseIntro id="cv-brief" label={brief.label} heading={brief.heading} body={brief.body}>
              <div className={styles.briefLists}>
                <div>
                  <p className={styles.blockLabel}>{brief.personalityLabel}</p>
                  <ul className={styles.traits}>
                    {brief.personality.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className={styles.blockLabel}>{brief.directionsLabel}</p>
                  <ol className={styles.directions}>
                    {brief.directions.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </CaseIntro>
            </Surface>
          </Container>
        </CaseSection>

        {/* 03 — Visual research: client references, the three logo styles, the best references */}
        <CaseSection tone="base" labelledBy="cv-research" className={styles.grain}>
          <Container className={caseStyles.stack}>
            <CaseIntro id="cv-research" label={research.label} heading={research.heading} body={research.body} />
            <section className={styles.wide} aria-label={research.referencesLabel}>
              <p className={styles.blockLabel}>{research.referencesLabel}</p>
              <StudySwitch label={research.referencesLabel} groups={research.references} />
            </section>
            <section className={styles.wide} aria-label={research.stylesLabel}>
              <p className={styles.blockLabel}>{research.stylesLabel}</p>
              <StudySwitch label={research.stylesLabel} groups={research.styles} />
            </section>
            <section className={cx(styles.wide, styles.best)} aria-labelledby="cv-best">
              <div className={styles.bestText}>
                <h3 id="cv-best" className={styles.subTitle}>
                  {research.best.label}
                </h3>
                <p className={styles.subText}>{research.best.text}</p>
                <ul className={styles.questions}>
                  {research.best.questions.map((q) => (
                    <li key={q}>{q}</li>
                  ))}
                </ul>
              </div>
              <Zoomable media={research.best.media}><img src={research.best.media.src} {...responsive(research.best.media.src)} alt={research.best.media.alt} loading="lazy" decoding="async" className={styles.studyImage} style={{ aspectRatio: research.best.media.aspectRatio, '--ar': research.best.media.aspectRatio } as CSSProperties} /></Zoomable>
            </section>
            <p className={cx(caseStyles.caption, styles.wide)}>{research.note}</p>
          </Container>
        </CaseSection>

        {/* 04 — Four concepts: all four at once, then each one up close; the portrait was chosen */}
        <CaseSection tone="paper" labelledBy="cv-concepts">
          <CaseGridLines region={{ right: 0, top: 2, width: 3, height: 10 }} hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 12, width: 3, height: 8 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 2, width: 3, height: 10 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 12, width: 3, height: 8 }} strength="faint" hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="cv-concepts" label={concepts.label} heading={concepts.heading} body={concepts.body} />
            <div className={styles.wide}>
              <CaseFigure media={concepts.overview} className={styles.flat} />
            </div>
            <div className={styles.wide}>
              <ConceptSwitch />
            </div>
          </Container>
        </CaseSection>

        {/* 05 — The final identity: the approved logo, large, then its parts and construction */}
        <CaseSection tone="paper" labelledBy="cv-identity" className={styles.foam}>
          <CaseGridLines region={{ left: 0, top: 0, width: 3, height: 9 }} hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 4, width: 3, height: 14 }} strength="faint" hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="cv-identity" label={identity.label} heading={identity.heading} body={identity.body}>
              <figure className={cx(styles.quote, caseStyles.highlight)}>
                <blockquote>“{identity.quote}”</blockquote>
                <figcaption className={caseStyles.caption}>{identity.quoteLabel}</figcaption>
              </figure>
            </CaseIntro>
            <Reveal as="figure" className={styles.finalStage}>
              <img src={identity.logo.src} {...responsive(identity.logo.src)} alt={identity.logo.alt} loading="lazy" decoding="async" style={{ aspectRatio: identity.logo.aspectRatio } as CSSProperties} />
              <figcaption className={caseStyles.caption}>{identity.logo.caption}</figcaption>
            </Reveal>
            <section className={styles.wide} aria-label={identity.partsLabel}>
              <p className={styles.blockLabel}>{identity.partsLabel}</p>
              <Pair>
                {identity.parts.map((m, i) => (
                  <CaseFigure key={m.id} media={m} delay={i * 90} className={styles.flat} />
                ))}
              </Pair>
            </section>
            <section className={styles.wide} aria-label={identity.constructionLabel}>
              <p className={styles.blockLabel}>{identity.constructionLabel}</p>
              <Pair>
                {identity.construction.map((m, i) => (
                  <CaseFigure key={m.id} media={m} delay={i * 90} className={styles.flat} />
                ))}
              </Pair>
            </section>
          </Container>
        </CaseSection>

        {/* 06 — Visual language: the special variation edge to edge, then type, colour and graphics */}
        <CaseSection tone="base" labelledBy="cv-language" className={styles.grain}>
          <Container className={caseStyles.stack}>
            <CaseIntro id="cv-language" label={language.label} heading={language.heading} body={language.body} />
          </Container>
          <figure className={styles.band}>
            <img src={language.band.src} {...responsive(language.band.src)} alt={language.band.alt} loading="lazy" decoding="async" />
          </figure>
          <Container className={caseStyles.stack}>
            <section className={cx(styles.wide, styles.typeBlock)} aria-label={language.type.label}>
              <p className={styles.blockLabel}>{language.type.label}</p>
              <p className={styles.typeHero} style={{ fontFamily: language.type.family }}>
                {language.type.sample}
              </p>
              <p className={styles.typeAlphabet} style={{ fontFamily: language.type.family }}>
                {language.type.alphabet}
              </p>
              <p className={caseStyles.caption}>{language.type.name}{t(", for every word of the brand.")}</p>
            </section>
            <div className={styles.wide}>
              <CaseSwatches label={language.paletteLabel} groups={language.palette} note={language.paletteNote} />
            </div>
            <Pair>
              <CaseFigure media={language.tints} className={styles.flat} />
              <CaseFigure media={language.gradient} delay={90} className={styles.flat} />
            </Pair>
            <Pair>
              <CaseFigure media={language.dots} className={styles.flat} />
              <CaseFigure media={language.emblems} delay={90} className={styles.flat} />
            </Pair>
          </Container>
        </CaseSection>

        {/* 07 — Applications: only those in the guidelines; the card's details are placeholders */}
        <CaseSection tone="base" labelledBy="cv-applications" className={styles.grain}>
          <Container className={caseStyles.stack}>
            <CaseIntro id="cv-applications" label={applications.label} heading={applications.heading} body={applications.body} />
            <div className={styles.full}>
              <CaseFigure media={applications.card} className={styles.flat} />
            </div>
            <Pair>
              <CaseFigure media={language.icons} className={styles.flat} />
              <CaseFigure media={applications.emblemOnGradient} delay={90} className={styles.flat} />
            </Pair>
          </Container>
        </CaseSection>

        {/* 08 — Brand guidelines: legibility first — light backgrounds for the portrait, sizes, misuse, voice */}
        <CaseSection tone="paper" labelledBy="cv-guidelines">
          <CaseGridLines region={{ left: 0, top: 0, width: 3, height: 10 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 3, width: 2, height: 6 }} hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 8, width: 3, height: 12 }} strength="faint" hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="cv-guidelines" label={guidelines.label} heading={guidelines.heading} body={guidelines.body} />
            <div className={styles.usage}>
              <CaseFigure media={guidelines.usage} className={styles.flat} />
            </div>
            <div className={cx(styles.wide, styles.rules)}>
              <section aria-label={guidelines.sizesLabel}>
                <p className={styles.blockLabel}>{guidelines.sizesLabel}</p>
                <Zoomable media={guidelines.sizesMedia}><img src={guidelines.sizesMedia.src} {...responsive(guidelines.sizesMedia.src)} alt={guidelines.sizesMedia.alt} loading="lazy" decoding="async" className={styles.ruleImage} style={{ aspectRatio: guidelines.sizesMedia.aspectRatio } as CSSProperties} /></Zoomable>
                <table className={styles.sizes}>
                  <thead>
                    <tr>
                      <th scope="col">{t("Mark")}</th>
                      <th scope="col">{t("Digital")}</th>
                      <th scope="col">{t("Print")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {guidelines.sizes.map((s) => (
                      <tr key={s.mark}>
                        <th scope="row">{s.mark}</th>
                        <td>{s.digital}</td>
                        <td>{s.print}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <section aria-label={guidelines.misuseLabel}>
                <p className={styles.blockLabel}>{guidelines.misuseLabel}</p>
                <Zoomable media={guidelines.misuse}><img src={guidelines.misuse.src} {...responsive(guidelines.misuse.src)} alt={guidelines.misuse.alt} loading="lazy" decoding="async" className={styles.ruleImage} style={{ aspectRatio: guidelines.misuse.aspectRatio } as CSSProperties} /></Zoomable>
                <ul className={styles.misuse}>
                  {guidelines.misuseRules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </section>
            </div>
            <div className={styles.voiceNarrow}>
              <p className={styles.blockLabel}>{guidelines.voiceLabel}</p>
              <p className={styles.voiceIntro}>{guidelines.voiceIntro}</p>
              <ul className={styles.traits} aria-label={t("Voice traits")}>
                {guidelines.voice.flatMap((g) => g.traits).map((t) => (
                  <li key={t.name}>{t.name}</li>
                ))}
              </ul>
              <p className={styles.voiceIntro}>{t("The complete rules, from clear space to the brand voice, are in the guidelines.")}</p>
              <CaseDownload href={project.guidelines.href} note={project.guidelines.note} />
            </div>
          </Container>
        </CaseSection>

        {/* 09 — Reflections */}
        <CaseSection tone="base" labelledBy="cv-reflections" className={styles.grain}>
          <Container>
            <CaseIntro id="cv-reflections" label={reflections.label} heading={reflections.heading} body={reflections.body} />
          </Container>
        </CaseSection>

        {/* 10 — Credits */}
        <CaseSection tone="base" labelledBy="cv-credits" className={styles.grain}>
          <Container>
            <div className={styles.credits}>
              <CaseCredits id="cv-credits" label={credits.label} items={credits.items} statement={credits.statement} link={credits.link} next={credits.next} />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}

function Pair({ children }: { children: ReactNode }) {
  return <div className={cx(styles.wide, styles.pair)}>{children}</div>;
}

/** Tabs over a set of options; arrow keys move between them. Renders the active option's panel. */
function useTabs(count: number, initial = 0) {
  const [active, setActive] = useState(initial);
  const base = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const move = (to: number) => {
    const n = (to + count) % count;
    setActive(n);
    refs.current[n]?.focus();
  };
  const tabProps = (i: number) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[i] = el;
    },
    type: 'button' as const,
    role: 'tab',
    id: `${base}-tab-${i}`,
    'aria-selected': i === active,
    'aria-controls': `${base}-panel`,
    tabIndex: i === active ? 0 : -1,
    className: cx(motionStyles.switchTab, i === active && motionStyles.switchTabActive),
    onClick: () => setActive(i),
    onKeyDown: (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') move(i + 1);
      if (e.key === 'ArrowLeft') move(i - 1);
    },
  });
  const panelProps = { role: 'tabpanel', id: `${base}-panel`, 'aria-labelledby': `${base}-tab-${active}` };
  return { active, tabProps, panelProps };
}

/** A research group: the slide's text as live text, beside its collage (and how it was grouped). */
function StudySwitch({ label, groups }: { label: string; groups: StudyGroup[] }) {
  const { active, tabProps, panelProps } = useTabs(groups.length);
  const g = groups[active];
  return (
    <div className={motionStyles.switch}>
      <div role="tablist" aria-label={label} className={motionStyles.switchTabs}>
        {groups.map((o, i) => (
          <button key={o.name} {...tabProps(i)}>
            {o.name}
          </button>
        ))}
      </div>
      <div {...panelProps} className={styles.studyPanel}>
        <div key={g.name} className={styles.studyText}>
          <h3 className={styles.subTitle}>{g.title}</h3>
          <p className={styles.subText}>{g.body}</p>
          {g.similarities && (
            <div className={styles.point}>
              <p className={styles.pointLabel}>{t("Similarities")}</p>
              <p className={styles.subText}>{g.similarities}</p>
            </div>
          )}
          {g.differences && (
            <div className={styles.point}>
              <p className={styles.pointLabel}>{t("Differences")}</p>
              <p className={styles.subText}>{g.differences}</p>
            </div>
          )}
          <div className={styles.point}>
            <p className={styles.pointLabel}>{t("Main colours")}</p>
            <ul className={styles.dots} aria-label={tf('Main colours: {list}', { list: g.colours.join(', ') })}>
              {g.colours.map((c) => (
                <li key={c} style={{ background: c }} />
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.studyMedia}>
          <StudyImage media={g.media} />
          {g.diagram && (
            <figure className={styles.diagram}>
              <Zoomable media={g.diagram}><img key={g.diagram.id} src={g.diagram.src} {...responsive(g.diagram.src)} alt={g.diagram.alt} decoding="async" style={{ aspectRatio: g.diagram.aspectRatio } as CSSProperties} /></Zoomable>
              <figcaption className={caseStyles.caption}>{t("Grouped by what they share.")}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  );
}

function StudyImage({ media }: { media: Shot }) {
  return (
    <Zoomable key={media.id} media={media}>
      <img key={media.id} src={media.src} {...responsive(media.src)} alt={media.alt} decoding="async" className={styles.studyImage} style={{ aspectRatio: media.aspectRatio, '--ar': media.aspectRatio } as CSSProperties} />
    </Zoomable>
  );;
}

/** The four concepts one at a time, opening on the chosen portrait. */
function ConceptSwitch() {
  const { active, tabProps, panelProps } = useTabs(concepts.options.length, concepts.chosenIndex);
  const o = concepts.options[active];
  return (
    <div className={motionStyles.switch}>
      <div role="tablist" aria-label={t("The four logo concepts")} className={motionStyles.switchTabs}>
        {concepts.options.map((c, i) => (
          <button key={c.name} {...tabProps(i)}>
            {c.name}
          </button>
        ))}
      </div>
      <div {...panelProps} className={styles.conceptPanel}>
        <Zoomable media={o.media}><img key={o.media.id} src={o.media.src} {...responsive(o.media.src)} alt={o.media.alt} decoding="async" className={styles.conceptImage} style={{ aspectRatio: o.media.aspectRatio } as CSSProperties} /></Zoomable>
        <div className={styles.conceptText}>
          <p className={styles.idea}>{o.idea}</p>
          <p className={styles.subText}>{o.text}</p>
          {active === concepts.chosenIndex && <p className={styles.chosen}>{concepts.chosenNote}</p>}
        </div>
      </div>
    </div>
  );
}
