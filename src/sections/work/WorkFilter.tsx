import type { WorkCategory } from '../../content/projects';
import styles from './WorkFilter.module.css';
import { t } from '../../i18n/translate';

export type FilterOption = { value: WorkCategory | null; label: string; count: number };

/**
 * The Work filter: All, then each kind of project, with how many there are. A toggle group
 * (aria-pressed), so screen readers hear which one is on; the choice lives in the URL.
 */
export function WorkFilter({ options, value, onChange }: { options: FilterOption[]; value: WorkCategory | null; onChange: (v: WorkCategory | null) => void }) {
  return (
    <div className={styles.filter} role="group" aria-label={t("Filter projects")}>
      {options.map((o) => (
        <button key={o.label} type="button" className={styles.option} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
          <span className={styles.count}>{o.count}</span>
        </button>
      ))}
    </div>
  );
}
