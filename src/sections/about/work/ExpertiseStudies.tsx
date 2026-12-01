import type { CSSProperties, ReactNode } from 'react';
import type { ExpertiseStudy } from '../../../content/about';
import { t } from '../../../i18n/translate';

/*
 * Seven small drawn studies, one per area of expertise, in one shared language: a 200-unit square
 * on a faint construction grid, hairline ink, white paper and one restrained touch of solid red.
 * Each plays once when it comes into view (see AreasSection.module.css for the motion) and
 * rests in its finished state, which is the drawing itself: with reduced motion that state is
 * all there is.
 */

/** timing for one element: its delay (and optional duration) in ms, plus any extra CSS variables */
const at = (d: number, extra: Record<string, string | number> = {}) =>
  ({ '--d': `${d}ms`, ...Object.fromEntries(Object.entries(extra).map(([k, v]) => [`--${k}`, typeof v === 'number' ? `${v}px` : v])) }) as CSSProperties;

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 200 200" className="st" role="img" aria-label={label}>
      <g className="st-grid" aria-hidden="true">
        {[25, 50, 75, 100, 125, 150, 175].map((v) => (
          <g key={v}>
            <line x1={v} y1={0} x2={v} y2={200} />
            <line x1={0} y1={v} x2={200} y2={v} />
          </g>
        ))}
      </g>
      {children}
    </svg>
  );
}

/* 01 · Several possible directions; some stop short, the rest converge on one clear objective. */
function Strategy() {
  const starts = [34, 67, 100, 133, 166];
  const target = { x: 154, y: 100 };
  return (
    <Frame label={t("Several paths from the left: two stop short, three converge on a single target, its centre in red.")}>
      {starts.map((y, i) => {
        const deadEnd = i === 0 || i === 4;
        const end = deadEnd ? { x: 96, y: y + (y < 100 ? 22 : -22) } : { x: target.x - 24, y: target.y };
        const d = deadEnd
          ? `M 24 ${y} C 60 ${y}, 74 ${end.y}, ${end.x} ${end.y}`
          : `M 24 ${y} C 82 ${y}, 96 ${target.y}, ${end.x} ${end.y}`;
        return (
          <g key={y}>
            <circle cx={24} cy={y} r={2.5} className="st-dot st-pop" style={at(i * 90)} />
            <path d={d} pathLength={1} className={`st-draw ${deadEnd ? 'st-faint' : 'st-ink'}`} style={at(200 + i * 140)} />
            {deadEnd && <circle cx={end.x} cy={end.y} r={3} className="st-faint st-paper st-pop" style={at(900 + i * 60)} />}
          </g>
        );
      })}
      <circle cx={target.x} cy={target.y} r={24} pathLength={1} className="st-ink st-draw" style={at(900, { t: '700ms' })} />
      <circle cx={target.x} cy={target.y} r={13} pathLength={1} className="st-ink st-draw" style={at(1100, { t: '600ms' })} />
      <circle cx={target.x} cy={target.y} r={5} className="st-red st-pop" style={at(1500)} />
    </Frame>
  );
}

/* 02 · Separate workstreams, each at its own point, are brought into line at one decision and
   move on together from it. */
function Leadership() {
  const lanes = [
    { y: 62, from: 46 },
    { y: 90, from: 80 },
    { y: 118, from: 58 },
    { y: 146, from: 92 },
  ];
  const line = 112;
  return (
    <Frame label={t("Four lanes of work, each at a different point, brought into line on one red decision line and continuing forward together.")}>
      <rect x={line - 5} y={34} width={10} height={10} className="st-red st-pop" style={at(0)} />
      <line x1={line} y1={46} x2={line} y2={162} pathLength={1} className="st-ink st-draw st-lead" style={at(150, { t: '700ms' })} />
      {lanes.map((l, i) => (
        <g key={l.y}>
          <line x1={24} y1={l.y} x2={line} y2={l.y} className="st-faint" />
          <circle cx={line} cy={l.y} r={4.5} className="st-dot st-move" style={at(700 + i * 110, { mx: l.from - line, t: '650ms' })} />
          <path d={`M ${line + 8} ${l.y} H 170 M 165 ${l.y - 4} L 170 ${l.y} L 165 ${l.y + 4}`} pathLength={1} className="st-ink st-draw" style={at(1400 + i * 90, { t: '600ms' })} />
        </g>
      ))}
    </Frame>
  );
}

/* 03 · Scattered findings; a few connect into a pattern, which is drawn round and marked red. */
function Research() {
  const loose = [
    [34, 40], [158, 34], [172, 92], [166, 152], [128, 172], [84, 168], [36, 150], [22, 98], [150, 124],
  ];
  const pattern = [
    [72, 74], [108, 56], [130, 92], [100, 120], [66, 108],
  ];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [1, 3]];
  return (
    <Frame label={t("Scattered dots; five of them connect into a pattern, circled, with the connected dots in red.")}>
      {loose.map(([x, y], i) => (
        <circle key={`l${i}`} cx={x} cy={y} r={2.5} className="st-dot st-pop" style={at(i * 70)} />
      ))}
      {links.map(([a, b], i) => (
        <line
          key={`k${i}`}
          x1={pattern[a][0]}
          y1={pattern[a][1]}
          x2={pattern[b][0]}
          y2={pattern[b][1]}
          pathLength={1}
          className="st-ink st-draw"
          style={at(800 + i * 120, { t: '500ms' })}
        />
      ))}
      <circle cx={98} cy={89} r={50} className="st-faint st-dashed st-fade" style={at(1500)} />
      {pattern.map(([x, y], i) => (
        <circle key={`p${i}`} cx={x} cy={y} r={3.5} className="st-red st-pop" style={at(300 + i * 80)} />
      ))}
    </Frame>
  );
}

/* 04 · One root unfolds into connected levels, each opening after the one above it. */
function Systems() {
  const level2 = [52, 100, 148];
  const level3 = [
    [34, 70],
    [100],
    [130, 166],
  ];
  return (
    <Frame label={t("A hierarchy: a red root opens into three nodes, which open into five more, joined by right-angled lines.")}>
      <rect x={94} y={26} width={12} height={12} className="st-red st-pop" style={at(0)} />
      <path d="M 100 38 V 62 M 52 62 H 148 M 52 62 V 86 M 100 62 V 86 M 148 62 V 86" pathLength={1} className="st-ink st-draw" style={at(250, { t: '800ms' })} />
      {level2.map((x, i) => (
        <rect key={x} x={x - 6} y={86} width={12} height={12} className="st-ink st-paper st-pop" style={at(900 + i * 100)} />
      ))}
      {level2.map((x, i) => {
        const kids = level3[i];
        const d = kids.length === 1 ? `M ${x} 98 V 146` : `M ${x} 98 V 122 M ${kids[0]} 122 H ${kids[1]} ${kids.map((k) => `M ${k} 122 V 146`).join(' ')}`;
        return <path key={`c${x}`} d={d} pathLength={1} className="st-ink st-draw" style={at(1250 + i * 120, { t: '700ms' })} />;
      })}
      {level3.flat().map((x, i) => (
        <circle key={`n${x}`} cx={x} cy={151} r={5} className="st-ink st-paper st-pop" style={at(1800 + i * 80)} />
      ))}
    </Frame>
  );
}

/* 05 · A pointer switches a control; the interface answers: the switch turns red, new content opens. */
function Experience() {
  return (
    <Frame label={t("An interface: a pointer switches a toggle on, the toggle turns red and a panel of content appears.")}>
      <rect x={34} y={36} width={132} height={128} rx={8} className="st-ink st-paper" />
      <line x1={46} y1={56} x2={96} y2={56} className="st-ink" />
      <line x1={46} y1={66} x2={78} y2={66} className="st-faint" />
      <rect x={116} y={50} width={36} height={18} rx={9} className="st-ink st-fillred" style={at(1150)} />
      <circle cx={143} cy={59} r={6} className="st-ink st-paper st-move" style={at(1150, { mx: -18, t: '450ms' })} />
      <circle cx={136} cy={62} r={10} className="st-redline st-ripple" style={at(1000)} />
      {[96, 110, 124].map((y, i) => (
        <line key={y} x1={46} y1={y} x2={i === 2 ? 112 : 154} y2={y} pathLength={1} className="st-ink st-draw" style={at(1400 + i * 150, { t: '600ms' })} />
      ))}
      <rect x={46} y={136} width={40} height={14} rx={3} className="st-faint st-fade" style={at(1850)} />
      {/* the pointer: arrives at the switch, then rests on it */}
      <path d="M 134 62 L 134 82 L 139 77 L 143 86 L 146 84.5 L 142 76 L 149 76 Z" className="st-ink st-paper st-move" style={at(200, { mx: 26, my: 52, t: '800ms' })} />
    </Frame>
  );
}

/* 06 · Construction lines are drawn first; the letterforms appear inside them. */
function Visual() {
  return (
    <Frame label={t("Geometric construction lines, a circle, a square, diagonals and type lines, with the letters Aa set inside them and a red square on the circle.")}>
      <line x1={14} y1={150} x2={186} y2={150} pathLength={1} className="st-faint st-draw" style={at(0, { t: '700ms' })} />
      <line x1={14} y1={98} x2={186} y2={98} pathLength={1} className="st-faint st-draw" style={at(120, { t: '700ms' })} />
      <line x1={14} y1={62} x2={186} y2={62} pathLength={1} className="st-faint st-draw" style={at(240, { t: '700ms' })} />
      <circle cx={100} cy={106} r={58} pathLength={1} className="st-faint st-draw" style={at(400, { t: '1000ms' })} />
      <rect x={42} y={48} width={116} height={116} pathLength={1} className="st-faint st-draw" style={at(550, { t: '1000ms' })} />
      <line x1={42} y1={48} x2={158} y2={164} pathLength={1} className="st-faint st-draw" style={at(800, { t: '700ms' })} />
      <line x1={158} y1={48} x2={42} y2={164} pathLength={1} className="st-faint st-draw" style={at(900, { t: '700ms' })} />
      <text x={100} y={150} textAnchor="middle" className="st-glyph st-fade" style={at(1300, { fy: 6, t: '900ms' })}>
        {t("Aa")}
      </text>
      <rect x={95} y={43} width={10} height={10} className="st-red st-pop" style={at(1800)} />
    </Frame>
  );
}

/* 07 · Lines of code are typed; the interface they describe builds up beside them. */
function Prototyping() {
  const code = [
    [0, 40], [8, 52], [16, 30], [16, 44], [8, 22], [8, 48], [0, 34],
  ];
  return (
    <Frame label={t("Lines of code on the left are typed, then the interface they make builds up on the right, its button in red.")}>
      {code.map(([indent, w], i) => (
        <rect key={i} x={24 + indent} y={54 + i * 14} width={w} height={3} rx={1.5} className="st-code st-grow" style={at(i * 140, { t: '380ms' })} />
      ))}
      <path d="M 92 100 H 106 M 102 96 L 106 100 L 102 104" pathLength={1} className="st-ink st-draw" style={at(1050, { t: '400ms' })} />
      <rect x={114} y={42} width={64} height={116} rx={7} className="st-ink st-paper st-fade" style={at(1150, { fy: 6 })} />
      <line x1={122} y1={54} x2={150} y2={54} className="st-ink st-fade" style={at(1300, { fy: 4 })} />
      <rect x={122} y={64} width={48} height={32} rx={2} className="st-faint st-fade" style={at(1400, { fy: 4 })} />
      <line x1={122} y1={106} x2={170} y2={106} className="st-faint st-fade" style={at(1500, { fy: 4 })} />
      <line x1={122} y1={115} x2={158} y2={115} className="st-faint st-fade" style={at(1580, { fy: 4 })} />
      <rect x={122} y={132} width={34} height={12} rx={3} className="st-red st-pop" style={at(1800)} />
    </Frame>
  );
}

export const studies: Record<ExpertiseStudy, () => ReactNode> = {
  strategy: Strategy,
  leadership: Leadership,
  research: Research,
  systems: Systems,
  experience: Experience,
  visual: Visual,
  prototyping: Prototyping,
};
