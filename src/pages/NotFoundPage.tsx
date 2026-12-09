import { usePageTitle } from './usePageTitle';
import { Section, Surface } from '../components/primitives/Section';
import { Container } from '../components/primitives/Container';
import { BodyText, DisplayHeading } from '../components/primitives/Typography';
import { EditorialGridBackground } from '../components/primitives/EditorialGridBackground';
import { TextLink } from '../components/primitives/TextLink';
import { Reveal } from '../motion/Reveal';
import { t } from '../i18n/translate';
import styles from './NotFoundPage.module.css';

/**
 * An address with no page. Built like Contact: the headline, a short note and the ways on at the
 * left; at the right, the code set large on a dark panel over a small red grid block.
 * The saved 404.html files (scripts/og/pages.mjs) carry this page with a real 404 status.
 */
export function NotFoundPage() {
  usePageTitle(t('Page not found'));
  const ways = [
    { href: '/', label: t('Home') },
    { href: '/work', label: t('Work') },
    { href: '/about', label: t('About') },
    { href: '/contact', label: t('Contact') },
  ];
  return (
    <Section tone="dark" spacing="none" className={styles.page} aria-labelledby="not-found-title">
      {/* the panel sits on this block: one small detail of the grid, as on every dark page */}
      <EditorialGridBackground region={{ right: 0, top: 4, width: 8, height: 7 }} hideBelow="desktop" fill />
      <Container className={styles.inner}>
        <div className={styles.intro}>
          <DisplayHeading as="h1" id="not-found-title" text={t('This page doesn’t exist.')} />
          <Reveal delay={200}>
            <BodyText className={styles.body}>{t('The address may be mistyped, or the page may have moved. You can continue from here:')}</BodyText>
          </Reveal>
          <Reveal delay={300}>
            <nav aria-label={t('Places to continue')}>
              <ul className={styles.ways}>
                {ways.map((way) => (
                  <li key={way.href}>
                    <TextLink href={way.href}>{way.label}</TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        </div>

        <Reveal delay={350} className={styles.cardWrap}>
          <Surface className={styles.card} snap={1024}>
            <p className={styles.code} aria-hidden="true">
              404
            </p>
            <p className={styles.codeLabel}>{t('Page not found')}</p>
          </Surface>
        </Reveal>
      </Container>
    </Section>
  );
}
