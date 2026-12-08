import type { CSSProperties } from 'react';
import type { MediaAsset } from '../primitives/Media';
import { MediaPlaceholder } from '../primitives/Media';
import { ImageReveal } from '../../motion/ImageReveal';
import { CardCaption } from './CardCaption';
import { GridBackdrop } from '../primitives/GridBackdrop';
import type { WorkThumb as WorkThumbData } from '../../content/projects';
import { WorkThumb } from '../../sections/work/WorkThumb';
import styles from './ProjectGrid.module.css';

/** Where a card sits on the desktop 21-column grid, in cells (Figma: Home and Work project grids). */
export type GridPlacement = { col: number; span: number; row: number; rows: number; /** rows the card moves up from 1280px */ lift?: number };

export type ProjectCardData = {
  href: string;
  title: string;
  category: string;
  description?: string;
  media: MediaAsset;
  /** The project's animated thumbnail (same as on the Work page); the still cover otherwise. */
  thumb?: WorkThumbData;
  placement: GridPlacement;
};

/**
 * The asymmetric project grid. On desktop each card is placed on whole grid cells, image
 * first, caption on a clean surface in the row below. Below 1024px the cards flow in two
 * columns, then one, keeping each image's proportions.
 */
export function ProjectGrid({ items, label }: { items: ProjectCardData[]; label: string }) {
  return (
    <ul className={styles.grid} aria-label={label}>
      {items.map((item, i) => {
        const { col, span, row, rows, lift } = item.placement;
        const style = {
          gridColumn: `${col + 1} / span ${span}`,
          // image rows + room for the caption (title, discipline, summary); --lift is set from 1280px
          gridRow: `calc(${row + 1} - var(--lift, 0)) / span ${rows + 5}`,
          '--lift-rows': lift ?? 0,
          '--rows': rows,
          '--span': span,
          '--ratio': `${span} / ${rows}`,
        } as CSSProperties;
        return (
          <li key={item.href} className={styles.card} style={style}>
            {/* below desktop the cards reflow off the grid: a paper backdrop keeps the squares whole */}
            <GridBackdrop below={1024} />
            <ImageReveal delay={(i % 2) * 120}>
              {item.thumb ? (
                <div className={styles.media}>
                  <WorkThumb thumb={item.thumb} />
                </div>
              ) : (
                <MediaPlaceholder media={item.media} className={styles.media} />
              )}
            </ImageReveal>
            <CardCaption title={item.title} href={item.href} meta={item.category} summary={item.description} />
          </li>
        );
      })}
    </ul>
  );
}
