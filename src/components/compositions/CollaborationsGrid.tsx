import type { MediaAsset } from '../primitives/Media';
import { MediaPlaceholder } from '../primitives/Media';
import { Surface } from '../primitives/Section';
import { ItemTitle } from '../primitives/Typography';
import { Reveal } from '../../motion/Reveal';
import styles from './CollaborationsGrid.module.css';
import { responsive } from '../primitives/responsive';

export type Collaboration = {
  name: string;
  /** Logo in its original colors. `aspectRatio` keeps the slot size until the file is supplied. */
  logo: MediaAsset;
  /** For a light logo: the brand colour it sits on, shown as a small tile behind it. */
  logoBackground?: string;
  /** No logo file yet: the name set in type instead (never a made-up logo). */
  wordmark?: string;
  text: string;
  /** Home band: the logo shape on a transparent ground (drawn in one colour), when `logo` has a
      background of its own. */
  mark?: string;
  /** Home band: the brand colour a card fills with on hover (from the case study's theme), and
      whether its logo and text turn ink or stay white on it. */
  brand?: string;
  onBrand?: 'white' | 'ink';
  /** Home band: the case study the card opens (its slug under /work). */
  project?: string;
};

/**
 * Client logos + how I helped each (Figma: Home "Previous Collaborations"), three to a row.
 * Columns start on grid columns 3, 9 and 15. The whole block (title, logos, texts) sits on
 * one white panel snapped to whole grid cells.
 */
export function CollaborationsGrid({ heading, headingId, items }: { heading: string; headingId: string; items: Collaboration[] }) {
  return (
    <Surface className={styles.wrap} snap>
      <ItemTitle as="h2" id={headingId}>
        {heading}
      </ItemTitle>
      <ul className={styles.grid}>
        {items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={i * 90} className={styles.item}>
            <div className={styles.logo}>
              {item.wordmark && !item.logo.src ? (
                <p className={styles.wordmark}>{item.wordmark}</p>
              ) : item.logo.src ? (
                <span className={item.logoBackground ? styles.logoTile : styles.logoPlain} style={item.logoBackground ? { background: item.logoBackground } : undefined}>
                  <img src={item.logo.src} {...responsive(item.logo.src)} alt={item.logo.alt ?? item.name} loading="lazy" decoding="async" />
                </span>
              ) : (
                <MediaPlaceholder media={{ ...item.logo, alt: item.logo.alt ?? item.name }} />
              )}
            </div>
            <p className={styles.text}>{item.text}</p>
          </Reveal>
        ))}
      </ul>
    </Surface>
  );
}
