import { useMotionPaused, setMotionPaused } from '../../motion/motionPause';
import { useReducedMotion } from '../../motion/useInView';
import { t } from '../../i18n/translate';
import styles from './MotionToggle.module.css';

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/**
 * Pauses or plays the site's looping animations (see motionPause). Not shown when the system
 * asks for reduced motion: then nothing loops in the first place.
 */
export function MotionToggle({ className }: { className?: string }) {
  const paused = useMotionPaused();
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <button type="button" className={cx(styles.toggle, className)} onClick={() => setMotionPaused(!paused)}>
      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
        {paused ? <path d="M5 2.8v10.4L13.2 8z" fill="currentColor" /> : <path d="M4.5 3v10M11.5 3v10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />}
      </svg>
      {paused ? t('Play animations') : t('Pause animations')}
    </button>
  );
}
