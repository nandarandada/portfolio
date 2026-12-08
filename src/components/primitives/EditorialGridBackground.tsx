import type { CSSProperties } from 'react';
import styles from './EditorialGridBackground.module.css';

/** Offsets and sizes in grid cells. Use `'full'` for an edge-to-edge span. */
type CellValue = number | 'full';

export type GridRegion = {
  /** Distance from the section's left edge, in cells. Omit when anchoring with `right`. */
  left?: number;
  /** Distance from the section's right edge, in cells. */
  right?: number;
  /** Distance from the section's top edge, in cells. Omit when anchoring with `bottom`. */
  top?: number;
  bottom?: number;
  width: CellValue;
  height: CellValue;
};

type EditorialGridBackgroundProps = {
  region?: GridRegion;
  /**
   * `brand`: the fine red line (or a soft white line on red surfaces).
   * `paper`: the faint pink-grey line used on white editorial pages.
   */
  variant?: 'brand' | 'paper';
  /** Line opacity, 0–1. */
  opacity?: number;
  /** Fade the region out toward one side so it recedes behind the composition. */
  fade?: 'left' | 'right' | 'top' | 'bottom';
  /** Below this breakpoint the region is not drawn (mobile simplification). */
  hideBelow?: 'tablet' | 'desktop';
  /** Draw the lines in on load: verticals rise from the bottom while horizontals sweep across. */
  drawIn?: boolean;
  /**
   * A margin block: never wider than the whole cells that fit in the section's margin with the
   * minimum gap to the text (`--margin-cells`), so it never reaches text and its squares stay whole.
   */
  fitMargin?: boolean;
  /** Grid style 1: a side block `--side-count` squares wide (5 on desktop, 3 on tablet). */
  side?: boolean;
  /**
   * Large screens: a margin block keeps its designed clearance to the text and may gain at most
   * `--grid-extend` cells towards the page edge. `fill` lifts that limit, for a block that is the
   * ground of a composition (the Home hero's statement box sits on it) rather than a margin block.
   */
  fill?: boolean;
  className?: string;
};

const toLength = (value: CellValue | undefined) =>
  value === undefined ? undefined : value === 'full' ? '100%' : `calc(var(--cell) * ${value})`;

/**
 * The width of a block anchored to the page edge, `count` cells as designed. Its inner edge stays
 * where the design puts it relative to the content (the field), so the editorial clearance to the
 * text is kept, and the block grows only outward, into the whole cells the grid gains outside the
 * field. Up to 1600px the field is the whole width and this is exactly `count` cells. Unless `fill`, it gains at most `--grid-extend` cells: the margin is not
 * filled just because it is there.
 */
const edgeWidth = (count: number | string, fill: boolean) => {
  const reach = `calc(var(--field-offset) + var(--cell) * ${count})`;
  return fill ? reach : `min(${reach}, calc(var(--cell) * (${count} + var(--grid-extend))))`;
};

/**
 * The Frosa red grid as a decorative layer.
 * - Cells come from the section (`--cell`), so every region on the page shares
 *   one rhythm and lines land on the same columns across sections.
 * - Regions are placed in cell units, never in pixels, so they adapt to the width.
 * - The layer sits below content (z-index 0) and ignores the pointer.
 * Keep text off the grid: place regions in margins, or put content on a `Surface`.
 */
export function EditorialGridBackground({
  region = { left: 0, top: 0, width: 'full', height: 'full' },
  variant = 'brand',
  opacity = 1,
  fade,
  hideBelow,
  drawIn = false,
  fitMargin = false,
  side = false,
  fill = false,
  className,
}: EditorialGridBackgroundProps) {
  // A full-height region stops at its last complete row (see .fullHeight), so the grid
  // never ends in cut-off squares at the bottom of a section.
  const fullHeight = region.height === 'full' && region.bottom === undefined;
  const style = {
    left: toLength(region.left),
    right: toLength(region.right),
    top: toLength(region.top),
    bottom: toLength(region.bottom),
    width: (() => {
      const edge = region.left === 0 || region.right === 0;
      if (side) return edgeWidth('var(--side-count)', fill);
      if (region.width === 'full') return fitMargin ? 'var(--margin-cells)' : '100%';
      const designed = edge ? edgeWidth(region.width, fill) : toLength(region.width);
      return fitMargin ? `min(${designed}, var(--margin-cells))` : designed;
    })(),
    height: fullHeight ? undefined : toLength(region.height),
    '--top': toLength(region.top ?? 0),
    opacity,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      data-grid-full={fullHeight ? '' : undefined}
      className={[
        styles.grid,
        styles[variant],
        fullHeight && styles.fullHeight,
        fade && styles[`fade-${fade}`],
        hideBelow && styles[`hide-${hideBelow}`],
        drawIn && styles.drawIn,
        region.right !== undefined && styles.alignRight,
        region.bottom !== undefined && styles.alignBottom,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
    />
  );
}
