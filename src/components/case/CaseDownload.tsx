import styles from './Case.module.css';
import { t } from '../../i18n/translate';

/**
 * A link to download a project's delivered brand guidelines (a PDF in the case's own folder).
 * The label stays "Download Guidelines"; the note gives the format and size.
 */
export function CaseDownload({ href, note }: { href: string; note: string }) {
  return (
    <p className={styles.download}>
      <a href={href} download className={styles.downloadButton}>
        {t("Download Guidelines")}{' '}<span aria-hidden="true">↓</span>
      </a>
      <span className={styles.downloadNote}>{note}</span>
    </p>
  );
}

