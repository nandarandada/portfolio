import { useId, useState, type ReactNode } from 'react';
import styles from './OrgModels.module.css';
import tabStyles from '../../components/primitives/Tabs.module.css';
import { t } from '../../i18n/translate';

/*
 * The nine organisational models of the discovery deck ("Org Structure", 2025, pp. 11–44),
 * redrawn: each with the deck's own description and example units, the role each level plays
 * in it (division, department, sector, team), and what it asks of a configurable structure in
 * Appose. The "implication" lines are my design reading of the research, not findings.
 */

type Node = { name: string; level?: string; children?: Node[]; path?: boolean };
type Model = { name: string; text: string; levels: string; implication: string; render: () => ReactNode };

const MODELS: Model[] = [
  {
    name: 'Hierarchical',
    text: 'A vertical structure: decisions come from the top in a clear chain of command, with a rigid division of roles and centralised control.',
    levels: 'All four levels, in a fixed order: divisions under leadership, departments inside them, then sectors and teams.',
    implication: 'The model Appose’s original structure was built for: fixed levels describe it well.',
    render: () =>
      tree({
        name: 'CEO / Board',
        path: true,
        children: [
          { name: 'Sales' },
          { name: 'Technology', level: 'Division', path: true, children: [{ name: 'Infrastructure' }, { name: 'Development', level: 'Department', path: true, children: [{ name: 'APIs' }, { name: 'Integration', level: 'Sector', path: true, children: [{ name: 'Front-End' }, { name: 'Back-End', level: 'Team', path: true }] }] }] },
        ],
      }),
  },
  {
    name: 'Functional',
    text: 'Divided by function: Marketing, Finance, HR, IT. It favours specialisation, but can create silos between departments.',
    levels: 'Departments are the main blocks; divisions are less common. Sectors and teams sit inside departments.',
    implication: 'A company may start at departments, with no divisions: levels need to be optional.',
    render: () =>
      tree({
        name: 'CEO / Board',
        path: true,
        children: [{ name: 'Marketing' }, { name: 'IT', level: 'Department', path: true, children: [{ name: 'Helpdesk' }, { name: 'Support', level: 'Sector', path: true, children: [{ name: 'Infrastructure Support', level: 'Team', path: true }] }] }, { name: 'Sales' }, { name: 'HR' }],
      }),
  },
  {
    name: 'Divisional',
    text: 'Divided by products, regions or markets. Each division operates almost like a mini-company.',
    levels: 'Divisions are the main units; each has its own departments (finance, marketing, HR), then sectors and teams.',
    implication: 'The same department names repeat under each division, so a unit is defined by its place, not its name.',
    render: () =>
      tree({
        name: 'CEO / Board',
        path: true,
        children: [{ name: 'Europe' }, { name: 'Latin America', level: 'Division', path: true, children: [{ name: 'Operations' }, { name: 'Sales', level: 'Department', path: true, children: [{ name: 'Corporate Accounts', level: 'Sector', path: true, children: [{ name: 'Large Account Support', level: 'Team', path: true }] }] }, { name: 'Marketing' }] }, { name: 'Asia' }],
      }),
  },
  {
    name: 'Matrix',
    text: 'Functional and divisional at once, with multiple reporting lines: teams work with more than one leader, functional and project.',
    levels: 'Divisions are projects or markets, arranged vertically; departments are functions, arranged horizontally; teams sit where they cross.',
    implication: 'A team belongs to two parents. A nested tree can show only one of them: the main limit of the approach.',
    render: () => (
      <Grid
        corner={['Department', 'Project']}
        cols={['Project A', 'Project B', 'Project C']}
        rows={[
          ['Technology', ['IT Team 1', 'IT Team 2', 'IT Team 3']],
          ['Finance', ['Finance Team 1', 'Finance Team 2', 'Finance Team 3']],
          ['HR', ['HR Team 1', 'HR Team 2', 'HR Team 3']],
        ]}
      />
    ),
  },
  {
    name: 'Network',
    text: 'A flexible model, with collaboration between internal and external teams. Autonomous teams, with more horizontal coordination.',
    levels: 'Divisions work independently but collaborate in the network; departments support all of them; teams draw members from several units.',
    implication: 'People and teams cross unit boundaries: the structure has to allow links beyond a single parent.',
    render: () => (
      <div className={styles.network}>
        <span className={styles.hub}>{t("CEO / Board")}</span>
        <div className={styles.peers}>
          {[
            ['Europe', 'Division'],
            ['IT', 'Department'],
            ['Design', ''],
            ['HR', ''],
            ['Marketing', ''],
          ].map(([n, l]) => (
            <span key={n} className={l ? styles.on : styles.off}>
              {t(n)}
              {l && <em className={styles.level}>{t(l)}</em>}
            </span>
          ))}
        </div>
        <p className={styles.mNote}>
          {t("Inside IT: Development")}{' '}<em className={styles.level}>{t("Sector")}</em>{' '}{t("→ Prototype")}{' '}<em className={styles.level}>{t("Team")}</em>{t(", with members from other units.")}
        </p>
      </div>
    ),
  },
  {
    name: 'Squads / Agile',
    text: 'Small multidisciplinary teams, focused on agility, innovation and fast results.',
    levels: 'Its own vocabulary: tribes group squads; squads are autonomous teams; chapters connect the same skill across squads; guilds connect shared interests.',
    implication: 'Levels need names the company chooses (tribe, squad, chapter, guild), not division and department.',
    render: () => (
      <Grid
        corner={['Squad', 'Chapter']}
        cols={['Development', 'Design', 'Product']}
        rows={[
          ['Feature Development', ['Developer', 'Designer', 'Product Owner']],
          ['Technical Support', ['Engineer', 'Designer', 'Support Lead']],
        ]}
        note={t("Tribe: the squads together. Guild: people across squads who share an interest.")}
      />
    ),
  },
  {
    name: 'Circular',
    text: 'The leader at the centre and teams around them, encouraging direct and horizontal communication.',
    levels: 'Divisions are large areas of activity; departments are cross-cutting support; teams are the main unit, around the edge.',
    implication: 'The order of levels runs outward, not downward: nesting still works, but “top” and “bottom” are only one way to draw it.',
    render: () => (
      <div className={styles.circle} role="img" aria-label={t("Circular structure: CEO and board at the centre, divisions in a ring around them, teams in the outer ring.")}>
        <span className={styles.ring3}>
          <i>{t("Fleet · Routing · Storage · Training · Pre-Sales")}</i>
        </span>
        <span className={styles.ring2}>
          <i>{t("Logistics · Support · Product · IT")}</i>
        </span>
        <span className={styles.ring1}>{t("CEO / Board")}</span>
        <span className={styles.ringKey}>
          <em className={styles.level}>{t("Centre")}</em>{' '}{t("leadership ·")}{' '}<em className={styles.level}>{t("Ring")}</em>{' '}{t("divisions ·")}{' '}<em className={styles.level}>{t("Edge")}</em>{' '}{t("teams")}
        </span>
      </div>
    ),
  },
  {
    name: 'Project-Based',
    text: 'Teams assembled temporarily for specific projects. Autonomous teams with more participatory leadership.',
    levels: 'Projects are the main unit, grouped in divisions by type of deliverable; departments support them; teams are temporary and multidisciplinary.',
    implication: 'Units are created and closed over time: the deck’s topics ask for temporary teams “with time to die”.',
    render: () =>
      tree({
        name: 'CEO / Board',
        path: true,
        children: [{ name: 'Digital Product', level: 'Division', path: true, children: [{ name: 'New e-commerce app', level: 'Project', path: true, children: [{ name: 'Programming', level: 'Team', path: true }, { name: 'Testing' }] }] }, { name: 'International Expansion' }],
      }),
  },
  {
    name: 'Horizontal / Flat',
    text: 'Few or no hierarchical layers. Autonomous teams with more participatory leadership.',
    levels: 'Teams are the operational base; departments may exist with a lighter role; sectors usually do not.',
    implication: 'Some companies need only one or two levels: the structure must stay simple when it is shallow.',
    render: () =>
      tree({
        name: 'CEO / Board',
        path: true,
        children: [{ name: 'Product Development', level: 'Team', path: true }, { name: 'Customer Support', level: 'Team', path: true }, { name: 'Human Resources', level: 'Department', path: true }, { name: 'IT' }],
      }),
  },
];

function Grid({ corner, cols, rows, note }: { corner: [string, string]; cols: string[]; rows: Array<[string, string[]]>; note?: string }) {
  return (
    <div className={styles.matrix} role="table" aria-label={`${t(corner[0])} / ${t(corner[1])}`}>
      <div role="row" className={styles.mRow}>
        <span role="columnheader" className={styles.mCorner}>
          <em>{t(corner[0])}</em> / <em>{t(corner[1])}</em>
        </span>
        {cols.map((p) => (
          <span key={p} role="columnheader" className={styles.mHead}>
            {t(p)}
          </span>
        ))}
      </div>
      {rows.map(([r, cells]) => (
        <div key={r} role="row" className={styles.mRow}>
          <span role="rowheader" className={styles.mHead}>
            {t(r)}
          </span>
          {cells.map((c, i) => (
            <span key={i} role="cell" className={styles.mCell}>
              {t(c)}
            </span>
          ))}
        </div>
      ))}
      {note && <p className={styles.mNote}>{t(note)}</p>}
    </div>
  );
}

function tree(n: Node): ReactNode {
  return (
    <ul className={styles.tree}>
      <TreeNode n={n} />
    </ul>
  );
}

function TreeNode({ n }: { n: Node }) {
  return (
    <li>
      <span className={n.path ? styles.on : styles.off}>
        {t(n.name)}
        {n.level && <em className={styles.level}>{t(n.level)}</em>}
      </span>
      {n.children && (
        <ul>
          {n.children.map((c) => (
            <TreeNode key={c.name} n={c} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function OrgModels({ label }: { label: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const m = MODELS[active];
  return (
    <div className={styles.models}>
      <div role="tablist" aria-label={label} className={styles.tabs}>
        {MODELS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            id={`${base}-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel`}
            tabIndex={i === active ? 0 : -1}
            className={tabStyles.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const k = e.key;
              if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'Home' || k === 'End') {
                e.preventDefault();
                const n = k === 'Home' ? 0 : k === 'End' ? MODELS.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + MODELS.length) % MODELS.length;
                setActive(n);
                (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
              }
            }}
          >
            {t(x.name)}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${active}`} className={styles.panel}>
        <div key={m.name} className={styles.diagram}>
          {m.render()}
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>{t("How it works")}</dt>
            <dd>{t(m.text)}</dd>
          </div>
          <div>
            <dt>{t("The levels in it")}</dt>
            <dd>{t(m.levels)}</dd>
          </div>
          <div>
            <dt>{t("What it asks of Appose")}</dt>
            <dd>{t(m.implication)}</dd>
          </div>
        </dl>
        <p className={styles.counter}>
          {active + 1}{' '}{t("of")}{' '}{MODELS.length}{' '}{t("· from the discovery deck")}
        </p>
      </div>
    </div>
  );
}
