import { Link, NavLink } from 'react-router-dom';
import { navigation } from '../../content/site';
import { Container } from '../primitives/Container';
import { Wordmark } from '../primitives/Wordmark';
import { LanguageMenu } from './LanguageMenu';
import styles from './SiteHeader.module.css';
import { t } from '../../i18n/translate';

/**
 * Wordmark + primary navigation, overlaid on the top of each page (every page opens
 * on a dark surface). The current page is marked with the red dot from the Figma nav.
 */
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link to="/" className={styles.home} aria-label={t("Frosa — home")}>
          <Wordmark className={styles.wordmark} title={t("Frosa")} />
        </Link>
        <nav aria-label={t("Primary")}>
          <ul className={styles.nav}>
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink to={item.href} className={({ isActive }) => [styles.link, isActive && styles.active].filter(Boolean).join(' ')}>
                  {t(item.label)}
                </NavLink>
              </li>
            ))}
            <li>
              <LanguageMenu />
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}
