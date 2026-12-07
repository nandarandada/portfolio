import { type CSSProperties } from 'react';
import { useInView } from '../../motion/useInView';
import peopleTechnology from '../../content/cases/art/appose-people-technology.svg?raw';
import types from '../../content/cases/art/appose-types.svg?raw';
import styles from './ApposeArt.module.css';
import { t } from '../../i18n/translate';
import { unlabelSvg } from '../../components/case/unlabelSvg';

/*
 * Appose's diagrams, live: the symbol's construction, People + Technology, and People, Company,
 * Industry. The symbol paths are Appose's own (from the logo on appose.com); the guides follow its
 * three rings, measured from the artwork, as drawn in the brand guidelines. The two diagrams are
 * the guidelines' own SVGs. Each animates once when it comes into view, never with reduced motion.
 */

/* each ring's own centre and its outer and inner edge, fitted to the logo's paths (the three rings
   are not exactly concentric, so each pair of guides follows its own ring) */
const RINGS: Array<{ cx: number; cy: number; r: [number, number] }> = [
  { cx: 17.7, cy: 17.51, r: [17.553, 15.707] },
  { cx: 17.76, cy: 17.57, r: [14.66, 12.798] },
  { cx: 17.715, cy: 17.685, r: [11.752, 9.907] },
];
/* the crosshair, at the rings' common centre */
const C = { x: 17.725, y: 17.59 };
/* the rounded ends: each centre and radius fitted to the round end of its own path */
const CAP_R = 0.945;
const CAPS: Array<[number, number]> = [[12.692,27.294],[27.935,21.14],[23.233,26.908],[21.19,27.845],[17.789,28.414],[16.076,28.337],[26.393,6.791],[15.298,4.139],[31.219,27.23],[29.124,5.248],[31.754,8.364],[32.97,10.594]];
const PARTS: Array<[string, string]> = [["outer", "M17.7745 0.000855055C16.2922 0.0155046 14.785 0.222289 13.266 0.628531C3.89537 3.13754 -1.93088 12.6338 0.587835 22.0286C3.10373 31.4111 12.9344 36.9041 22.3175 34.3917C26.3569 33.3104 29.692 30.9085 31.9807 27.7819C32.2886 27.3611 32.1989 26.7734 31.7772 26.4663C31.3554 26.1598 30.7605 26.2494 30.4527 26.6703C28.4087 29.4621 25.4327 31.6015 21.8252 32.5673C13.425 34.8165 4.65319 29.8881 2.41358 21.5368C0.177353 13.1972 5.33714 4.69715 13.7498 2.4445C19.1785 0.990823 24.4905 2.43944 28.4995 5.95757C28.8908 6.30127 29.4879 6.26352 29.8324 5.87249C30.1775 5.48146 30.1397 4.88421 29.7479 4.54051C26.4065 1.60892 22.2227 -0.0430935 17.7745 0.000855055Z"], ["middle", "M15.1171 3.21699C14.7506 3.28629 14.3869 3.36517 14.0215 3.46265C6.11525 5.58007 1.33099 13.488 3.46685 21.4517C5.56324 29.2711 13.659 33.6716 21.5534 31.5576C29.4631 29.4402 34.0737 21.6196 31.9807 13.8148C31.1344 10.6572 29.4535 7.94258 26.9709 6.04265C26.5565 5.72487 25.9656 5.79868 25.6464 6.21224C25.3267 6.62581 25.4011 7.21856 25.8161 7.53578C27.9227 9.14835 29.4 11.4911 30.155 14.3072C31.9717 21.0821 27.9825 27.88 21.0606 29.7332C14.1242 31.5908 7.11327 27.7194 5.30049 20.9598C3.44317 14.0323 7.5807 7.14136 14.5053 5.28708C14.8262 5.20143 15.1447 5.12762 15.465 5.06677C15.9792 4.96873 16.3181 4.47572 16.2206 3.96355C16.1236 3.45138 15.6308 3.11895 15.1171 3.21699Z"], ["inner", "M16.8577 5.99138C16.0785 6.0404 15.3026 6.15816 14.5307 6.36494C8.31765 8.02822 4.62669 14.4261 6.29399 20.6454C7.1736 23.9252 9.44986 26.6686 12.255 28.1296C12.7185 28.3707 13.2885 28.1944 13.5287 27.7307C13.7695 27.2675 13.593 26.6996 13.1301 26.4579C10.7929 25.2408 8.86965 22.9183 8.12819 20.1535C6.73154 14.9433 9.81015 9.59121 15.015 8.19782C20.2583 6.79372 25.9233 9.84701 27.3103 15.02C27.8409 16.9965 27.6943 19.012 27.0476 20.824C26.8717 21.3153 27.1248 21.8528 27.6165 22.0286C28.1082 22.205 28.6461 21.952 28.822 21.4601C29.586 19.3196 29.7749 16.9092 29.1361 14.5275C27.6684 9.05256 22.3101 5.64993 16.8577 5.99138Z"], ["dash", "M31.5821 7.42534C31.4608 7.44675 31.343 7.49859 31.2336 7.56958C30.7955 7.85356 30.6692 8.43108 30.9534 8.86775C31.387 9.53486 31.7755 10.2397 32.1081 10.9807C32.3218 11.4562 32.88 11.6692 33.3565 11.4562C33.833 11.2427 34.0455 10.6837 33.8318 10.2087C33.4591 9.37823 33.0278 8.58885 32.5412 7.84116C32.328 7.5138 31.9446 7.3611 31.5821 7.42534Z"], ["dash", "M23.1074 25.966C22.9856 25.9829 22.8627 26.0263 22.7505 26.0933C22.1726 26.4381 21.5518 26.7266 20.8909 26.9503C20.3964 27.1177 20.1292 27.6518 20.2966 28.1465C20.4641 28.6412 21.0082 28.9083 21.5027 28.7404C22.2904 28.4739 23.0273 28.1347 23.7186 27.7222C24.1674 27.4551 24.3174 26.8731 24.0502 26.4241C23.8494 26.0877 23.4722 25.9158 23.1074 25.966Z"], ["dash", "M16.229 27.3999C15.7153 27.3064 15.218 27.6501 15.1256 28.1634L15.1425 28.1549C15.1408 28.1611 15.1351 28.1657 15.134 28.1719L15.1256 28.1634C15.0325 28.6778 15.3759 29.1731 15.8896 29.2666C16.4997 29.3776 16.9823 29.3664 17.4689 29.3602C17.4689 29.3602 17.4396 29.3602 17.514 29.3602C17.5885 29.3602 17.7914 29.3602 17.7914 29.3602C18.3136 29.3579 18.7365 28.9319 18.7342 28.4096C18.7319 27.8873 18.3051 27.4659 17.783 27.4676C17.6493 27.4681 17.5287 27.4664 17.4182 27.4676C16.9428 27.4732 16.6536 27.4766 16.229 27.3999Z"]];

export function ApposeConstruction({ label }: { label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  return (
    <div ref={ref} className={styles.construction} data-inview={inView} role="img" aria-label={label}>
      <svg viewBox="-3.5 -3.5 42.4 42" aria-hidden="true">
        <g className={styles.guides}>
          {RINGS.flatMap((ring, ri) =>
            ring.r.map((r, j) => <circle key={`${ri}-${j}`} cx={ring.cx} cy={ring.cy} r={r} style={{ '--i': ri * 2 + j } as CSSProperties} />),
          )}
          <line x1={C.x - 20} y1={C.y} x2={C.x + 20} y2={C.y} />
          <line x1={C.x} y1={C.y - 20} x2={C.x} y2={C.y + 20} />
        </g>
        <g className={styles.symbol}>
          {PARTS.map(([k, d], i) => (
            <path key={i} d={d} className={styles[k]} style={{ '--i': i } as CSSProperties} />
          ))}
        </g>
        <g className={styles.caps}>
          {CAPS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={CAP_R} style={{ '--i': i } as CSSProperties} />
          ))}
        </g>
      </svg>
    </div>
  );
}

/** The guidelines' SVG, inline so it can animate; its description is given here, in the page's language. */
function Live({ svg, className, label }: { svg: string; className: string; label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  return <div ref={ref} className={className} data-inview={inView} role="img" aria-label={t(label)} dangerouslySetInnerHTML={{ __html: unlabelSvg(svg) }} />;
}

export function ApposePeopleTechnology() {
  return <Live svg={peopleTechnology} className={styles.venn} label="People and Technology: a pink circle and a blue circle overlap, and where they meet is purple." />;
}

export function ApposeTypes() {
  return <Live svg={types} className={styles.types} label="People, Company and Industry: three circular symbols connected by dashed lines." />;
}
