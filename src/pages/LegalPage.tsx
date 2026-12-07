import { Fragment } from 'react';
import { GridPanelSection } from '../components/compositions/GridPanelSection';
import { Section } from '../components/primitives/Section';
import { Container } from '../components/primitives/Container';
import { BodyText, DisplayHeading } from '../components/primitives/Typography';
import { imprint, legalDetails, privacy, type LegalBlock, type LegalPart } from '../content/legal';
import { useLocale } from '../i18n/LocaleContext';
import { usePageTitle } from './usePageTitle';
import styles from './LegalPage.module.css';

/** A detail the site doesn't know yet: shown, marked, so the page can't go out incomplete unnoticed. */
function Missing({ what, lang }: { what: string; lang: 'de' | 'en' }) {
  return <mark className={styles.missing}>{lang === 'de' ? `[noch zu ergänzen: ${what}]` : `[to be completed: ${what}]`}</mark>;
}

function Field({ field, lang }: { field: Exclude<LegalPart, string>['field']; lang: 'de' | 'en' }) {
  const d = legalDetails;
  if (field === 'email') return <>{d.email}</>;
  if (field === 'vatId') return <>{d.vatId}</>;
  if (field === 'host') return d.host ? <>{d.host}</> : <Missing what={lang === 'de' ? 'Hosting-Anbieter mit Anschrift' : 'hosting provider and its address'} lang={lang} />;
  // the postal address, one line per part
  return (
    <>
      {d.name}
      <br />
      {d.business}
      <br />
      {d.street ?? <Missing what={lang === 'de' ? 'Straße und Hausnummer' : 'street and number'} lang={lang} />}
      <br />
      {d.city ?? <Missing what={lang === 'de' ? 'PLZ und Ort' : 'postcode and city'} lang={lang} />}
      <br />
      {d.country[lang]}
    </>
  );
}

function Block({ block, lang }: { block: LegalBlock; lang: 'de' | 'en' }) {
  // the VAT line only exists when there is a VAT ID
  if (block.paragraphs.some((p) => Array.isArray(p) && p.some((x) => typeof x !== 'string' && x.field === 'vatId')) && !legalDetails.vatId) return null;
  return (
    <section className={styles.block}>
      <h2 className={styles.blockTitle}>{block.title}</h2>
      {block.paragraphs.map((p, i) => (
        <BodyText key={i}>
          {typeof p === 'string'
            ? p
            : p.map((part, j) => (typeof part === 'string' ? <Fragment key={j}>{part}</Fragment> : <Field key={j} field={part.field} lang={lang} />))}
        </BodyText>
      ))}
    </section>
  );
}

/** Imprint or privacy policy: German on /de, English everywhere else. */
export function LegalPage({ kind }: { kind: 'imprint' | 'privacy' }) {
  const { locale } = useLocale();
  const lang = locale === 'de' ? 'de' : 'en';
  const text = (kind === 'imprint' ? imprint : privacy)[lang];
  usePageTitle(text.title);
  return (
    <>
      {/* the title on a dark band, as every page opens, so the header stays readable (the text
          section below is the one named by the title) */}
      <Section tone="dark" spacing="none" className={styles.head}>
        <Container>
          <DisplayHeading as="h1" id="legal-title" className={styles.title}>
            {text.title}
          </DisplayHeading>
        </Container>
      </Section>
      <GridPanelSection start={5} span={18} centered rowsAbove={2} id={`legal-${kind}`} labelledBy="legal-title">
        <div className={styles.column} lang={lang}>
          {text.intro && <BodyText className={styles.intro}>{text.intro}</BodyText>}
          {text.blocks.map((b) => (
            <Block key={b.title} block={b} lang={lang} />
          ))}
          {kind === 'privacy' && (
            <BodyText className={styles.updated}>{lang === 'de' ? `Stand: ${legalDetails.updated.de}` : `Last updated: ${legalDetails.updated.en}`}</BodyText>
          )}
        </div>
      </GridPanelSection>
    </>
  );
}
