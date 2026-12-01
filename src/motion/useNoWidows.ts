import { useEffect } from 'react';

const BLOCKS = 'p, li, dd, dt, figcaption, blockquote, h1, h2, h3, h4, td, th';
const NBSP = ' ';

/**
 * Keeps a single word from ending up alone on the last line of any text block: the space before
 * the last word becomes a non-breaking space, so the last two words always wrap together.
 * CSS `text-wrap: pretty` does this in some browsers, but not for long narrow paragraphs.
 *
 * It only touches text, never structure, and it is idempotent: it changes exactly the one space
 * before the final word, so React re-rendering a text node is simply re-processed. Headings
 * built line by line by TextReveal handle this themselves and are skipped, and so is anything
 * inside `data-widows="allow"` (text whose breaks follow a Figma frame exactly).
 */
export function useNoWidows(root: () => HTMLElement | null, key: string) {
  useEffect(() => {
    const el = root();
    if (!el) return;

    const fix = (block: Element) => {
      if (block.hasAttribute('aria-label') || block.closest('[data-widows="allow"]') || block.querySelector('[data-word], p, li, div, ul, ol')) return;
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      let last: Text | null = null;
      for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.textContent?.trim()) last = n as Text;
      if (!last) return;
      const text = last.textContent ?? '';
      const end = text.trimEnd();
      const start = Math.max(end.lastIndexOf(' '), end.lastIndexOf(NBSP));
      // the last word must be in this text node, preceded by a normal space, and short enough
      // that two words together can never overflow a narrow column
      if (start <= 0 || end[start] !== ' ' || end.length - start > 16) return;
      const before = end.slice(0, start).trimEnd();
      const prevWord = before.slice(Math.max(before.lastIndexOf(' '), before.lastIndexOf(NBSP)) + 1);
      if (prevWord.length + (end.length - start) > 26) return;
      if (block.textContent && block.textContent.trim().split(/\s+/).length < 4) return;
      last.textContent = `${text.slice(0, start)}${NBSP}${text.slice(start + 1)}`;
    };

    const run = () => el.querySelectorAll(BLOCKS).forEach(fix);
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        run();
      });
    };
    run();
    const observer = new MutationObserver(schedule);
    observer.observe(el, { childList: true, subtree: true, characterData: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [root, key]);
}
