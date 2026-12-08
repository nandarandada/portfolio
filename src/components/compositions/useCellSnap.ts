import { useLayoutEffect, type RefObject } from 'react';

/**
 * Rounds `target`'s height up to whole grid cells, so grid rows below it (and in the
 * next grid section) continue on the same rhythm.
 * `content` is measured (plus `target`'s vertical padding); `section` provides the cell
 * size (section width / --grid-cols).
 */
export function useCellSnap(
  section: RefObject<HTMLElement>,
  target: RefObject<HTMLElement>,
  content: RefObject<HTMLElement>,
  /**
   * `minCells`: never shorter than this many cells. `minWidth`: only snap from this viewport width up.
   * `clearance`: the content's last line may end close to `target`'s bottom edge, where a grid line
   * runs; keep at least --grid-gap between them (rounding up one more cell when it would be less).
   */
  { minCells = 0, minWidth = 0, clearance = false }: { minCells?: number; minWidth?: number; clearance?: boolean } = {},
) {
  useLayoutEffect(() => {
    const sectionEl = section.current;
    const targetEl = target.current;
    const contentEl = content.current;
    if (!sectionEl || !targetEl || !contentEl) return;

    const snap = () => {
      if (window.innerWidth < minWidth) {
        targetEl.style.minHeight = '';
        return;
      }
      const cols = Number(getComputedStyle(sectionEl).getPropertyValue('--grid-cols')) || 21;
      const cell = sectionEl.clientWidth / cols;
      if (!(cell > 0) || !Number.isFinite(cell)) return;
      const { paddingTop, paddingBottom } = getComputedStyle(targetEl);
      const natural = Math.max(contentEl.offsetHeight + parseFloat(paddingTop) + parseFloat(paddingBottom), cell * minCells);
      let cells = Math.ceil(natural / cell - 0.01);
      if (clearance) {
        // the lowest line of text in the content, measured from the target's top
        const top = targetEl.getBoundingClientRect().top;
        let textBottom = 0;
        const walker = document.createTreeWalker(contentEl, NodeFilter.SHOW_TEXT);
        const range = document.createRange();
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          if (!n.textContent?.trim()) continue;
          range.selectNodeContents(n);
          textBottom = Math.max(textBottom, range.getBoundingClientRect().bottom - top);
        }
        const gap = parseFloat(getComputedStyle(sectionEl).getPropertyValue('--grid-gap')) * parseFloat(getComputedStyle(document.documentElement).fontSize);
        if (textBottom > 0 && cells * cell - textBottom < gap) cells += 1;
      }
      targetEl.style.minHeight = `${cells * cell}px`;
    };

    snap();
    // Snapping resizes the section; defer to the next frame so observers never loop.
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(snap);
    });
    observer.observe(sectionEl);
    observer.observe(contentEl);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [section, target, content, minCells, minWidth, clearance]);
}
