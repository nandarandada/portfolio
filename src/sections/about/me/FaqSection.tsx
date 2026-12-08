import { GridPanelSection } from '../../../components/compositions/GridPanelSection';
import { KeywordStrip } from '../../../components/compositions/KeywordStrip';
import { Section } from '../../../components/primitives/Section';
import { EditorialHeading, SectionLabel } from '../../../components/primitives/Typography';
import { TextLink } from '../../../components/primitives/TextLink';
import { Reveal } from '../../../motion/Reveal';
import { faq, industries, type FaqItem as FaqItemData } from '../../../content/about';
import { useRef, type MouseEvent } from 'react';
import styles from './FaqSection.module.css';

const OPEN_MS = 420;
const CLOSE_MS = 320;
const EASE = 'cubic-bezier(0.19, 0.8, 0.22, 1)';

/**
 * One question. Still a native <details> (keyboard, screen readers, find-in-page), but the
 * answer slides open and closed: on a click the default toggle is held back while the answer's
 * height and opacity animate, then the element's `open` state is set. With reduced motion it
 * simply opens and closes.
 */
function FaqItem({ item }: { item: FaqItemData }) {
  const details = useRef<HTMLDetailsElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const running = useRef<Animation | null>(null);

  const toggle = (e: MouseEvent<HTMLElement>) => {
    const d = details.current;
    const a = answer.current;
    if (!d || !a || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    running.current?.cancel();
    if (!d.open) {
      d.open = true;
      const h = a.scrollHeight;
      const pad = getComputedStyle(a).paddingBottom;
      running.current = a.animate(
        [
          { height: '0px', paddingBottom: '0px', opacity: 0, transform: 'translateY(-6px)' },
          { height: `${h}px`, paddingBottom: pad, opacity: 1, transform: 'none' },
        ],
        { duration: OPEN_MS, easing: EASE },
      );
    } else {
      const h = a.offsetHeight;
      d.dataset.closing = 'true';
      const pad = getComputedStyle(a).paddingBottom;
      const anim = a.animate(
        [
          { height: `${h}px`, paddingBottom: pad, opacity: 1 },
          { height: '0px', paddingBottom: '0px', opacity: 0 },
        ],
        { duration: CLOSE_MS, easing: EASE },
      );
      running.current = anim;
      anim.onfinish = () => {
        d.open = false;
        delete d.dataset.closing;
        running.current = null;
      };
      anim.oncancel = () => {
        delete d.dataset.closing;
      };
    }
  };

  return (
    <details ref={details} className={styles.item}>
      <summary className={styles.question} onClick={toggle}>
        <span>{item.question}</span>
        <span className={styles.icon} aria-hidden="true" />
      </summary>
      <div ref={answer} className={styles.answer}>
        <p>{item.answer}</p>
        {item.image && (
          <img
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            loading="lazy"
            decoding="async"
            className={styles.photo}
          />
        )}
        {item.link && (
          <TextLink href={item.link.href} className={styles.link}>
            {item.link.label} <span aria-hidden="true">→</span>
          </TextLink>
        )}
      </div>
    </details>
  );
}

/**
 * End of About me: the industries running as a dark band after the timeline, then the FAQ on a
 * paper panel over the grid (grid style 2). Each question is a native <details>, so it opens and
 * closes with the keyboard and is announced as expandable; all start closed.
 * The languages, formerly their own block ("Talk with me"), are the first answer.
 */
export function FaqSection() {
  return (
    <>
      <Section tone="ink" spacing="none" className={styles.band} aria-label={industries.label}>
        <KeywordStrip items={industries.items} label={industries.label} motion="loop" duration={40} />
      </Section>
      <GridPanelSection start={3} span={22} centered rowsAbove={2} rowsBelow={0} labelledBy="faq-heading">
        <div className={styles.column}>
          <SectionLabel className={styles.label}>{faq.label}</SectionLabel>
          <EditorialHeading id="faq-heading" text={faq.heading} />
          <Reveal className={styles.list}>
            {faq.items.map((item) => (
              <FaqItem key={item.question} item={item} />
            ))}
          </Reveal>
        </div>
      </GridPanelSection>
    </>
  );
}
