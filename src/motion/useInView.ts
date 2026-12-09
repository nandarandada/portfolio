import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const REDUCE = '(prefers-reduced-motion: reduce)';
const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia(REDUCE).matches;
const noSubscription = () => () => undefined;
const hasObserver = () => typeof IntersectionObserver !== 'undefined';

/**
 * Reports once when an element first enters the viewport.
 * Returns `true` immediately when IntersectionObserver is unavailable or the
 * viewer prefers reduced motion, so content is never left hidden.
 * The page saved at build time is drawn as not yet seen with motion on (the browser's first
 * render must match it); the browser's own answers apply right after it takes the page over.
 */
export function useInView<T extends Element>(options: { rootMargin?: string; threshold?: number } = {}) {
  const { rootMargin = '0px 0px -12% 0px', threshold = 0.15 } = options;
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const reduced = useReducedMotion();
  const observable = useSyncExternalStore(noSubscription, hasObserver, () => true);
  const inView = seen || reduced || !observable;

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView, rootMargin, threshold]);

  return [ref, inView] as const;
}

const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCE);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

/** Whether the visitor prefers reduced motion (false in the saved page, then the browser's answer). */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
}
