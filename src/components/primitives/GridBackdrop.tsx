import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { useGridSnap } from './useGridSnap';
import styles from './Section.module.css';

/**
 * A paper backdrop for a block that does not sit on whole grid cells by itself (a card whose
 * image stacks full width on smaller screens). Placed as the block's first child, it covers the
 * smallest set of whole cells around the block and redraws their edges, so the grid around it
 * always ends in complete squares. Inside it, snapped captions drop their own edges, so no
 * extra line appears within the block.
 *
 * `below`: only from viewport widths under this value (where the block leaves the grid).
 */
export function GridBackdrop({ below = Infinity }: { below?: number }) {
  const self = useRef<HTMLSpanElement | null>(null);
  const host = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    host.current = self.current?.parentElement ?? null;
    setReady(true);
  }, []);

  const box = useGridSnap(host, ready, 0, below);

  useLayoutEffect(() => {
    const el = host.current;
    if (!el) return;
    if (box) el.setAttribute('data-snap-host', '');
    else el.removeAttribute('data-snap-host');
  }, [box]);

  return (
    <span
      ref={self}
      aria-hidden="true"
      className={styles.backdrop}
      style={
        (box
          ? { left: box.left, top: box.top, width: box.width + 1, height: box.height + 1 }
          : { display: 'none' }) as CSSProperties
      }
    />
  );
}
