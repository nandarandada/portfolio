import styles from './ApposeUi.module.css';
import { t, tf } from '../../i18n/translate';

/*
 * The four interface proposals from the process file, rebuilt in HTML so they stay sharp:
 * colours sampled from the original artwork, layouts and labels as in the file.
 */

const SUPPORT = [
  ['#0A0A0A', '#625DF5', '#FFFFFF', '#2A2767'],
  ['#F5AF5D', '#478FFA', '#5DE3F5', '#1CCF83'],
  ['#F14A4A', '#B523CC'],
];

export function SupportColours() {
  return (
    <div className={styles.support} role="img" aria-label={tf('Supporting colours: {list}.', { list: SUPPORT.flat().join(', ') })}>
      {SUPPORT.map((row, r) => (
        <div key={r} className={styles.supportRow}>
          {row.map((c) => (
            <span key={c} style={{ background: c }} className={c === '#FFFFFF' ? styles.white : undefined} />
          ))}
        </div>
      ))}
    </div>
  );
}

const Warn = () => (
  <svg viewBox="0 0 16 14" aria-hidden="true" className={styles.warn}>
    <path d="M8 1.5 15 13H1z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

export function BeforeAfter() {
  return (
    <div className={styles.ba}>
      <div className={styles.check} role="group" aria-label={t('Contrast check of the old component')}>
        {[
          ['Normal Text', ['FAIL', 'FAIL']],
          ['Large Text', ['AA', 'FAIL']],
          ['Graphics', ['AA']],
        ].map(([label, marks]) => (
          <div key={label as string} className={styles.checkRow}>
            <span>{label as string}</span>
            <span className={styles.marks}>
              {(marks as string[]).map((m, i) => (
                <b key={i} className={m === 'AA' ? styles.pass : styles.fail}>
                  {m}
                </b>
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className={styles.baRow}>
        <span className={styles.baLabel}>Before</span>
        <span className={styles.pill}>
          <Warn /> 44 %
        </span>
      </div>
      <div className={styles.baRow}>
        <span className={styles.baLabel}>After</span>
        <span className={styles.after}>
          <span className={styles.afterValue}>44 %</span>
          <span className={styles.track}>
            <span className={styles.fill} />
            <Warn />
          </span>
        </span>
      </div>
    </div>
  );
}

export function NearBlack() {
  return (
    <div className={styles.black}>
      <span className={styles.blackWord}>Positions</span>
      <span className={styles.blackLine} aria-hidden="true" />
      <span className={styles.blackHex}>#0A0A0A</span>
    </div>
  );
}

export function ReadingPanel() {
  return (
    <div className={styles.panel}>
      <svg viewBox="0 0 200 200" className={styles.rings} aria-hidden="true">
        <path d="M60 200 A140 140 0 0 1 200 60" />
        <path d="M95 200 A105 105 0 0 1 200 95" />
        <path d="M130 200 A70 70 0 0 1 200 130" />
      </svg>
      <p className={styles.panelTitle}>iOS Developer</p>
      <div className={styles.panelBody}>
        <div>
          <p className={styles.panelLabel}>Description</p>
          <p className={styles.panelText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum mollis nunc a molestie dictum. Mauris venenatis, felis scelerisque aliquet lacinia, nulla nisi venenatis odio, id blandit mauris ipsum id
            sapien. Vestibulum malesuada orci sit amet pretium facilisis. In lobortis congue augue, a commodo libero tincidunt scelerisque. Donec tempus congue lacinia. Phasellus lacinia felis est, placerat commodo odio
            tincidunt iaculis.
          </p>
          <p className={styles.panelLabel}>Similar Roles</p>
        </div>
        <div>
          <p className={styles.panelLabel}>Synonyms</p>
          <ul className={styles.syn}>
            <li>Syn 1</li>
            <li>Syn 2</li>
            <li>Syn 3</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
