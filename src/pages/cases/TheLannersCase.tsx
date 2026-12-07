import { useEffect, useId, useState, type CSSProperties, type ReactNode } from 'react';
import { usePageTitle } from '../usePageTitle';
import { Container } from '../../components/primitives/Container';
import { Surface } from '../../components/primitives/Section';
import { BodyText, DisplayHeading, EditorialHeading } from '../../components/primitives/Typography';
import { TextLink } from '../../components/primitives/TextLink';
import { Reveal } from '../../motion/Reveal';
import { CaseGridLines, CaseIntro, CaseSection, CaseTheme } from '../../components/case/CaseLayout';
import { CaseFigure } from '../../components/case/CaseMedia';
import { CaseScrollShot } from '../../components/case/CaseScrollShot';
import { CaseBleed, CaseSwitch, ScrollDrift } from '../../components/case/CaseMotion';
import { CaseCredits } from '../../components/case/CaseCredits';
import {
  audiences,
  bands,
  brand,
  collections,
  credits,
  landing,
  learnings,
  organising,
  project,
  screensNote,
  shop,
  stages,
  start,
  strokes,
  theLannersTheme,
} from '../../content/cases/theLanners';
import { lannersLogoPaths, lannersLogoViewBox } from '../../content/cases/theLannersLogo';
import caseStyles from '../../components/case/Case.module.css';
import styles from './TheLannersCase.module.css';
import { t } from '../../i18n/translate';
import { responsive } from '../../components/primitives/responsive';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * The Lanners — UX/UI design of a knitting brand's first website, within the Oowlish team.
 * Built on the shared case system and FROSA_DESIGN_SYSTEM.md (Arctic Arena is the reference):
 * chapter openings are `CaseIntro`, grid blocks follow Arctic's placement, full pages scroll
 * with the page (`CaseScrollScreen`). The project's own look comes from its screens, its palette
 * and the original yarn-stroke graphics. V1 (approved, partly implemented) and V2 (proposed, not
 * launched) are labelled wherever they appear.
 */
export function TheLannersCase() {
  usePageTitle(project.title);

  // the style-guide demo is set in Archivo Expanded (standing in for Acumin Wide): this page only
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/fonts/cases/the-lanners.css';
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // the hero's stage is white: the shared header is drawn in ink on this page
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.headerTone = 'ink';
    return () => {
      delete root.dataset.headerTone;
    };
  }, []);

  return (
    <CaseTheme theme={theLannersTheme}>
      <div className={styles.page}>
        {/* 01 — The project: the approved landing page on the brand's white, then the title */}
        <CaseSection tone="base" labelledBy="case-title" className={caseStyles.hero}>
          <div className={styles.stage}>
            <img src={strokes.yellow} {...responsive(strokes.yellow)} alt="" aria-hidden="true" className={cx(styles.stroke, styles.strokeHeroA)} />
            <img src={strokes.blue} {...responsive(strokes.blue)} alt="" aria-hidden="true" className={cx(styles.stroke, styles.strokeHeroB)} />
            <div className={styles.heroComposition}>
              <CaseFigure media={project.desktop} reveal={false} priority hideCaption className={styles.heroDesktop} />
              <ScrollDrift amount={36} className={styles.heroMobile}>
                <CaseFigure media={project.mobile} reveal={false} priority hideCaption className={styles.heroMobileFigure} />
              </ScrollDrift>
            </div>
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
                  {project.disciplines.map((discipline) => (
                    <li key={discipline}>{discipline}</li>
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
            </div>
            <div className={cx(caseStyles.column, styles.lead)}>
              <EditorialHeading text={project.headline} className={cx(caseStyles.columnHeading, styles.headline)} />
              <Reveal className={caseStyles.columnBody}>
                <BodyText dropCap>{project.body}</BodyText>
              </Reveal>
            </div>
          </Container>
        </CaseSection>

        {/* 02 — The starting point: the situation and the four goals */}
        <CaseSection tone="paper" labelledBy="tl-start">
          <CaseGridLines region={{ left: 0, top: 0, width: 4, height: 12 }} hideBelow="desktop" />
          <CaseGridLines region={{ left: 0, top: 12, width: 4, height: 7 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 2, width: 5, height: 17 }} strength="faint" hideBelow="desktop" />
          <CaseGridLines region={{ right: 0, top: 5, width: 2, height: 9 }} hideBelow="desktop" />
          <Container>
            <CaseIntro id="tl-start" label={start.label} heading={start.heading} body={start.body}>
              <ol className={styles.goals}>
                {start.goals.map((goal, i) => (
                  <li key={goal.title} className={styles.goal}>
                    <span className={styles.goalNumber} aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className={styles.goalTitle}>{goal.title}</p>
                    <p className={styles.goalText}>{goal.text}</p>
                  </li>
                ))}
              </ol>
            </CaseIntro>
          </Container>
        </CaseSection>

        {/* 03 — Who it was for: three audiences, each marked by one of the brand's colours */}
        <CaseSection tone="base" labelledBy="tl-audiences">
          <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="tl-audiences" label={audiences.label} heading={audiences.heading} body={audiences.body} />
            <ul className={styles.audiences}>
              {audiences.items.map((item) => (
                <li key={item.name} className={styles.audience} style={{ '--mark': item.colour } as CSSProperties}>
                  <Reveal>
                    <h3 className={styles.audienceName}>{item.name}</h3>
                    <p className={styles.audienceText}>{item.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <figure className={styles.story}>
              <blockquote>
                <p>“{audiences.story}”</p>
              </blockquote>
              <figcaption className={caseStyles.caption}>{audiences.storyLabel}</figcaption>
            </figure>
          </Container>
        </CaseSection>

        {/* the brand's own photography, edge to edge */}
        <CaseBleed media={bands.yarn} caption={bands.yarnCaption} className={styles.band} />

        {/* 04 — Organizing the experience: references, post-its, order, sitemap */}
        <CaseSection tone="paper" grid labelledBy="tl-organising">
          <Container className={caseStyles.stack}>
            <Surface snap className={caseStyles.paperSheet}>
              <CaseIntro id="tl-organising" label={organising.label} heading={organising.heading} body={organising.body} />
            </Surface>

            {/* the post-its lead; the competitors sit beside them, smaller, as reference material */}
            <div className={styles.research}>
              <Surface snap className={cx(caseStyles.paperBlock, styles.researchMain)}>
                <CaseFigure media={organising.postit} className={styles.sheetFigure} />
              </Surface>
              <Surface snap className={cx(caseStyles.paperBlock, styles.researchSide)}>
                <CaseFigure media={organising.competitors} className={styles.sheetFigure} />
              </Surface>
            </div>

            <Surface snap className={cx(caseStyles.paperBlock, styles.orderBlock)}>
              <p className={styles.note}>{organising.postitText}</p>
              <ContentOrder />
            </Surface>

            <Surface snap className={cx(caseStyles.paperBlock, styles.sitemapBlock)}>
              <Sitemap />
            </Surface>
          </Container>
        </CaseSection>

        {/* 05 — Two stages: what was approved, and what stayed a proposal */}
        <CaseSection tone="base" labelledBy="tl-stages">
          <Container className={caseStyles.stack}>
            <CaseIntro id="tl-stages" label={stages.label} heading={stages.heading} body={stages.body} />
            <div className={styles.stages}>
              {stages.items.map((stage) => (
                <article key={stage.key} className={cx(styles.stageCard, styles[`stage-${stage.key}`])} aria-labelledby={`tl-${stage.key}`}>
                  <Reveal>
                    <p className={styles.status}>{stage.status}</p>
                    <h3 id={`tl-${stage.key}`} className={styles.stageName}>
                      {stage.name}
                    </h3>
                    <ul className={styles.points}>
                      {stage.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </Reveal>
                </article>
              ))}
            </div>
          </Container>
        </CaseSection>

        {/* 06 — The landing page: the approved V1, whole, then up close */}
        <CaseSection tone="paper" labelledBy="tl-landing">
          <img src={strokes.green} {...responsive(strokes.green)} alt="" aria-hidden="true" className={cx(styles.stroke, styles.strokeLanding)} />
          <Container className={caseStyles.stack}>
            <CaseIntro id="tl-landing" label={landing.label} heading={landing.heading} body={landing.body}>
              <p className={cx(styles.statusLine, styles.statusV1)}>{landing.status}</p>
            </CaseIntro>
            <div className={styles.pair}>
              <CaseScrollShot media={landing.desktop} ratio="1600 / 1000" hint={t("Scroll inside the screen to see the whole page.")} />
              <ScrollDrift amount={40}>
                <CaseScrollShot media={landing.mobile} ratio="720 / 1440" />
              </ScrollDrift>
            </div>
            {/* how these screens differ from the design file, beside the screens themselves */}
            <div className={styles.screensNote} role="note" aria-label={screensNote.label}>
              <p className={styles.noteLabel}>{screensNote.label}</p>
              <p>{screensNote.text}</p>
            </div>

            <section className={styles.closeUps} aria-labelledby="tl-v1-details">
              <h3 id="tl-v1-details" className={styles.srOnly}>
                {landing.details.title}
              </h3>
              <figure className={styles.responsivePair}>
                <CaseFigure media={landing.details.collections} hideCaption className={styles.screen} />
                <ScrollDrift amount={28}>
                  <CaseFigure media={landing.details.collectionsMobile} hideCaption delay={90} className={styles.screen} />
                </ScrollDrift>
                <figcaption className={caseStyles.caption}>{landing.details.collectionsCaption}</figcaption>
              </figure>
              <CaseFigure media={{ ...landing.details.newsletter, caption: landing.details.newsletterCaption }} className={cx(styles.screen, styles.newsletter)} />
            </section>

            <section className={styles.patterns} aria-labelledby="tl-patterns">
              <div className={styles.subhead}>
                <h3 id="tl-patterns" className={styles.subTitle}>
                  {landing.patterns.title}
                </h3>
                <p className={styles.subText}>{landing.patterns.text}</p>
              </div>
              <div className={styles.patternPair}>
                <CaseFigure media={landing.patterns.list} hideCaption className={styles.screen} />
                <CaseFigure media={landing.patterns.detail} hideCaption delay={90} className={styles.screen} />
              </div>
            </section>
          </Container>
        </CaseSection>

        {/* 07 — Applying the brand: the client's identity, then the interface built from it */}
        <CaseSection tone="base" labelledBy="tl-brand">
          <CaseGridLines region={{ left: 0, top: 3, width: 3, height: 8 }} hideBelow="desktop" />
          <Container className={caseStyles.stack}>
            <CaseIntro id="tl-brand" label={brand.label} heading={brand.heading} body={brand.body} />
            <div className={styles.brandRow}>
              <figure className={styles.logoBlock}>
                <p className={styles.blockLabelOnDark}>{brand.logo.label}</p>
                <LannersLogo className={styles.logo} />
                <figcaption className={caseStyles.caption}>{brand.logo.caption}</figcaption>
              </figure>
              <Palette />
            </div>
            <CaseFigure media={{ ...brand.inUse.colour, caption: brand.inUse.colourCaption }} className={cx(styles.screen, styles.inUse)} />
            <TypeScale />
            <CaseFigure media={{ ...brand.inUse.type, caption: brand.inUse.typeCaption }} className={cx(styles.screen, styles.inUse)} />
            <StyleGuideDemo />
          </Container>
        </CaseSection>

        <CaseBleed media={bands.balls} position="center 70%" caption={bands.ballsCaption} className={styles.band} />

        {/* 08 — E-commerce proposal: V2, set apart and labelled as never launched */}
        <CaseSection tone="paper" labelledBy="tl-shop" className={styles.proposal}>
          <img src={strokes.red} {...responsive(strokes.red)} alt="" aria-hidden="true" className={cx(styles.stroke, styles.strokeShop)} />
          <Container className={caseStyles.stack}>
            <CaseIntro id="tl-shop" label={shop.label} heading={shop.heading} body={shop.body}>
              <p className={styles.proposalTag}>{shop.tag}</p>
            </CaseIntro>
            <div className={styles.pair}>
              <CaseScrollShot media={shop.desktop} ratio="1600 / 1000" hint={t("Scroll inside the screen to see the whole page.")} />
              <ScrollDrift amount={40}>
                <CaseScrollShot media={shop.mobile} ratio="720 / 1440" />
              </ScrollDrift>
            </div>
            <ShopDetail title={shop.details.browsing.title} caption={shop.details.browsing.caption}>
              <CaseFigure media={shop.details.browsing.navigation} hideCaption className={styles.screen} />
              <div className={styles.collections}>
                <CaseSwitch label={collections.label} options={collections.options} />
              </div>
            </ShopDetail>
            <ShopDetail title={shop.details.listing.title} caption={shop.details.listing.caption}>
              <CaseFigure media={shop.details.listing.media} hideCaption className={styles.screen} />
            </ShopDetail>
            <ShopDetail title={shop.details.product.title} caption={shop.details.product.caption} split>
              <CaseFigure media={shop.details.product.media} hideCaption className={styles.screen} />
              <CaseFigure media={shop.details.product.picker} hideCaption delay={90} className={styles.screen} />
            </ShopDetail>
            <ShopDetail title={shop.details.mobile.title} caption={shop.details.mobile.caption} split reverse>
              <ScrollDrift amount={28}>
                <CaseFigure media={shop.details.mobile.media} hideCaption className={styles.screen} />
              </ScrollDrift>
              <CaseFigure media={shop.details.mobile.related} hideCaption delay={90} className={styles.screen} />
            </ShopDetail>
          </Container>
        </CaseSection>

        {/* 09 — What changed: the recorded learnings, as recommendations */}
        <CaseSection tone="base" labelledBy="tl-learnings">
          <Container className={caseStyles.stack}>
            <CaseIntro id="tl-learnings" label={learnings.label} heading={learnings.heading} body={learnings.body}>
              <ol className={styles.learnings}>
                {learnings.items.map((item) => (
                  <li key={item.title}>
                    <p className={styles.learningTitle}>{item.title}</p>
                    <p className={styles.learningText}>{item.text}</p>
                  </li>
                ))}
              </ol>
            </CaseIntro>
          </Container>
        </CaseSection>

        {/* 10 — Credits */}
        <CaseSection tone="base" labelledBy="tl-credits" className={styles.creditsSection}>
          <Container>
            <div className={styles.credits}>
              <CaseCredits
                id="tl-credits"
                label={credits.label}
                items={credits.items}
                statement={credits.statement}
                logos={credits.logos}
                link={{ ...project.link, note: project.linkNote }}
                next={credits.next}
              />
            </div>
          </Container>
        </CaseSection>
      </div>
    </CaseTheme>
  );
}

/** The home page order and the questions behind it, set as text from the original page. */
function ContentOrder() {
  const { order } = organising;
  return (
    <div className={styles.order}>
      <div>
        <p className={styles.blockLabel}>{order.title}</p>
        <ol className={styles.steps}>
          {order.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <div>
        <p className={styles.blockLabel}>{order.questionsLabel}</p>
        <ul className={styles.questions}>
          {order.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The sitemap as a tree: Home, its seven pages, and their children; the profile branch is V2. */
function Sitemap() {
  const { sitemap } = organising;
  return (
    <figure className={styles.sitemap}>
      <p className={styles.blockLabel}>{sitemap.title}</p>
      <div className={styles.tree}>
        <p className={styles.node}>{sitemap.root}</p>
        <ul className={styles.branches}>
          {sitemap.branches.map((branch) => (
            <li key={branch.name} className={cx(styles.branch, branch.v2 && styles.branchV2)}>
              <span className={styles.node}>{branch.name}</span>
              {branch.v2 && <span className={styles.v2Tag}>{sitemap.v2Label}</span>}
              {branch.children && (
                <ul className={styles.children}>
                  {branch.children.map((child) => (
                    <li key={child}>
                      <span className={cx(styles.node, styles.childNode)}>{child}</span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className={caseStyles.caption}>{sitemap.caption}</figcaption>
    </figure>
  );
}

/** The interface palette from the style guide, as live colour. */
function Palette() {
  const { palette } = brand;
  return (
    <div className={styles.palette}>
      <p className={styles.blockLabelOnDark}>{palette.label}</p>
      <ul className={styles.pairs} aria-label={t("Brand colours, strong and soft")}>
        {palette.pairs.map((c) => (
          <li key={c.name} className={styles.colour}>
            <span className={styles.chipStrong} style={{ background: c.strong }} />
            <span className={styles.chipSoft} style={{ background: c.soft }} />
            <span className={styles.colourName}>{c.name}</span>
            <span className={styles.colourHex}>
              {c.strong} · {c.soft}
            </span>
          </li>
        ))}
      </ul>
      <ul className={styles.greys} aria-label={t("Grey scale")}>
        {palette.greys.map((g) => (
          <li key={g.name}>
            <span className={styles.grey} style={{ background: g.hex }} />
            <span className={styles.colourName}>{g.name}</span>
            <span className={styles.colourHex}>{g.hex}</span>
          </li>
        ))}
      </ul>
      <p className={caseStyles.caption}>{palette.note}</p>
    </div>
  );
}

/**
 * The style guide's menu, button and field, rebuilt so they can be tried: open the collections
 * menu, hover the items, press the button, type an address. Nothing is sent anywhere.
 */
function StyleGuideDemo() {
  const { demo } = brand;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const valid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  return (
    <section className={styles.demo} aria-labelledby={`${id}-label`}>
      <p id={`${id}-label`} className={styles.blockLabelOnDark}>
        {demo.label}
      </p>
      <div className={styles.demoSheet}>
        <div className={styles.menu}>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls={`${id}-menu`}
            onClick={() => setOpen((o) => !o)}
          >
            {demo.menu.label} <span aria-hidden="true">{open ? '▴' : '▾'}</span>
          </button>
          {open && (
            <ul id={`${id}-menu`} className={styles.menuList}>
              {demo.menu.items.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className={cx(styles.menuItem, picked === item && styles.menuItemPicked)}
                    onClick={() => {
                      setPicked(item);
                      setOpen(false);
                    }}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.buttons}>
          <button type="button" className={styles.lButton}>
            {demo.button}
          </button>
          <button type="button" className={styles.lButton} disabled>
            {demo.inactive}
          </button>
        </div>

        <form
          className={styles.field}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const ok = valid(value);
            setError(!ok);
            setDone(ok);
          }}
        >
          <label htmlFor={`${id}-email`} className={styles.fieldLabel}>
            {demo.emailLabel}
          </label>
          <div className={styles.fieldRow}>
            <input
              id={`${id}-email`}
              type="email"
              autoComplete="off"
              className={cx(styles.input, error && styles.inputError)}
              placeholder={demo.emailPlaceholder}
              value={value}
              aria-invalid={error}
              aria-describedby={`${id}-status`}
              onChange={(e) => {
                setValue(e.target.value);
                setDone(false);
                if (error && valid(e.target.value)) setError(false);
              }}
            />
            <button type="submit" className={styles.lButton}>
              {demo.subscribe}
            </button>
          </div>
          <p id={`${id}-status`} className={cx(styles.status, done && styles.statusOk)} aria-live="polite">
            {error ? demo.error : done ? demo.valid : ''}
          </p>
        </form>
      </div>
      <p className={caseStyles.caption}>{demo.note}</p>
    </section>
  );
}

/** The Lanners logo as vector, in the current text colour. */
function LannersLogo({ className }: { className?: string }) {
  return (
    <svg viewBox={lannersLogoViewBox} className={className} role="img" aria-label={t("The Lanners")}>
      {lannersLogoPaths.map((d) => (
        <path key={d.slice(0, 24)} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

/** The style guide's type scale, set live in white on the dark page. */
function TypeScale() {
  const { typography } = brand;
  return (
    <section className={styles.typeScale} aria-label={typography.label}>
      <p className={styles.blockLabelOnDark}>{typography.label}</p>
      <ul className={styles.typeRows}>
        {typography.rows.map((row) => (
          <li key={row.name} className={styles.typeRow}>
            <span className={styles.typeSample} style={{ fontSize: `${row.size}px`, fontWeight: row.weight }}>
              {row.name}
            </span>
            <dl className={styles.typeSpec}>
              <div>
                <dt>{t("Font")}</dt>
                <dd>{t("Acumin")}</dd>
              </div>
              <div>
                <dt>{t("Weight")}</dt>
                <dd>{row.weightName}</dd>
              </div>
              <div>
                <dt>{t("Size")}</dt>
                <dd>{row.size}</dd>
              </div>
              <div>
                <dt>{t("Letter spacing")}</dt>
                <dd>{row.spacing}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <p className={caseStyles.caption}>{typography.note}</p>
    </section>
  );
}

/** One part of the e-commerce proposal: a short title, its screens, one caption. */
function ShopDetail({ title, caption, split = false, reverse = false, children }: { title: string; caption: string; split?: boolean; reverse?: boolean; children: ReactNode }) {
  const id = useId();
  return (
    <section className={styles.shopDetail} aria-labelledby={id}>
      <h3 id={id} className={styles.detailTitle}>
        {title}
      </h3>
      <div className={cx(styles.detailBody, split && styles.detailSplit, reverse && styles.detailReverse)}>{children}</div>
      <p className={caseStyles.caption}>{caption}</p>
    </section>
  );
}
