import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { AnnotationKey } from '../../content/cases/apposeOrganization';
import styles from './OrgNavigator.module.css';

/*
 * The final Appose organisation page, rebuilt from the final Figma exports: a dark rail; the
 * organisation's units; a shared top bar over the unit's job roles and the selected role; the
 * role's template, description, Employees / Required Skills, Sort by, Assign Employee and each
 * person's match and menu (See Profile, Unassign…, Delete Opening); and search across units,
 * roles and employees with each result's path. Fictional data. On narrow screens the same layers
 * show one at a time, with the path kept above them.
 *
 * It reports its meaningful state (`onState`) so the page can explain the decision behind it.
 */

type Unit = { id: string; name: string; colour: string; children?: Unit[] };
type Role = { id: string; code: string; name: string; colour: string; tint: string; unit: string; template: string; text: string; skills: Array<[string, number]> };
type Person = { id: string; name: string; match: number; tone: string };

const ORG: Unit = {
  id: 'root',
  name: 'Appose GmbH',
  colour: '#0A0A0A',
  children: [
    {
      id: 'tech',
      name: 'Technology',
      colour: '#F5AF5D',
      children: [
        { id: 'rnd', name: 'Research and Development', colour: '#625DF5' },
        {
          id: 'pd',
          name: 'Product Development',
          colour: '#F14A4A',
          children: [
            { id: 'be', name: 'Back-End', colour: '#5DE3F5' },
            { id: 'fe', name: 'Front-End', colour: '#D96BE8' },
          ],
        },
      ],
    },
    { id: 'hr', name: 'HR', colour: '#F5C842', children: [{ id: 'rec', name: 'Recruiting', colour: '#F5C842' }] },
    { id: 'mkt', name: 'Marketing', colour: '#625DF5', children: [{ id: 'dm', name: 'Digital Marketing', colour: '#1CCF83' }] },
  ],
};

const ROLES: Role[] = [
  { id: 'it', code: 'IT', name: 'IT Manager', colour: '#625DF5', tint: '#EBEAFF', unit: 'tech', template: 'IT Manager Senior', text: 'The IT Manager is responsible for overseeing all aspects of the organisation’s technology infrastructure. They coordinate systems, networks and the people who run them, and plan for what the company will need next.', skills: [['IT Strategy', 4], ['Network Management', 3], ['Budgeting', 3], ['Vendor Management', 2]] },
  { id: 'sa', code: 'SA', name: 'System Administrator', colour: '#F5B800', tint: '#FEF0C7', unit: 'tech', template: 'System Administrator', text: 'Keeps servers and internal systems reliable, secure and up to date, and supports the teams that depend on them.', skills: [['Linux', 4], ['Cloud Infrastructure', 3], ['Security', 3]] },
  { id: 'ds', code: 'DS', name: 'Data Scientist', colour: '#26272B', tint: '#E4E4E7', unit: 'rnd', template: 'Data Scientist', text: 'Builds models and analyses that turn workforce data into decisions, and explains them to the people who use them.', skills: [['Python', 5], ['Machine Learning', 4], ['Statistics', 4], ['Data Visualisation', 3]] },
  { id: 'qa', code: 'QA', name: 'Quality Assurance', colour: '#478FFA', tint: '#E0EDFF', unit: 'pd', template: 'QA Engineer', text: 'Tests features before release and keeps quality measurable across the product.', skills: [['Test Automation', 4], ['Regression Testing', 3]] },
  { id: 'se', code: 'SE', name: 'Software Engineer', colour: '#F06A20', tint: '#FDEAD7', unit: 'be', template: 'Software Engineer', text: 'Designs, builds and maintains the services behind the product, from APIs to data storage.', skills: [['Go', 4], ['APIs', 4], ['Databases', 3], ['System Design', 3]] },
  { id: 'ux', code: 'UIUX', name: 'UX/UI Designer', colour: '#625DF5', tint: '#EBEAFF', unit: 'fe', template: 'Senior Product Designer', text: 'Shapes how people use the product, from research and flows to interface and design system.', skills: [['User Research', 4], ['Interaction Design', 4], ['Figma', 5], ['Design Systems', 3]] },
  { id: 're', code: 'RE', name: 'Recruiter', colour: '#1CCF83', tint: '#DCFAE6', unit: 'rec', template: 'Talent Acquisition Specialist', text: 'Finds and hires the people each unit needs, and keeps the hiring process clear for candidates.', skills: [['Sourcing', 4], ['Interviewing', 3]] },
  { id: 'ms', code: 'MS', name: 'Marketing Strategist', colour: '#B523CC', tint: '#FBE8FF', unit: 'dm', template: 'Marketing Strategist', text: 'Plans campaigns and the channels that reach new customers.', skills: [['Content Strategy', 4], ['SEO', 3], ['Analytics', 3]] },
];

const PEOPLE: Person[] = [
  { id: 'p1', name: 'Olivia Rhye', match: 87, tone: '#E9D7FE' },
  { id: 'p2', name: 'Andi Lane', match: 42, tone: '#FEDF89' },
  { id: 'p3', name: 'Candice Wu', match: 11, tone: '#D1E0FF' },
  { id: 'p4', name: 'Demi Wilkinson', match: 72, tone: '#FCCEEE' },
  { id: 'p5', name: 'Ava Wright', match: 54, tone: '#C3F5D7' },
  { id: 'p6', name: 'Anaiah Whitten', match: 91, tone: '#FDDCAB' },
  { id: 'p7', name: 'Phoenix Baker', match: 38, tone: '#D9D6FE' },
  { id: 'p8', name: 'Lana Steiner', match: 46, tone: '#FECDCA' },
  { id: 'p9', name: 'Drew Cano', match: 79, tone: '#B2DDFF' },
  { id: 'p10', name: 'Natali Craig', match: 25, tone: '#E4E7EC' },
];

const START: Record<string, string[]> = { it: ['p1', 'p4'], sa: ['p7'], ds: ['p6', 'p9'], qa: ['p3'], se: ['p2', 'p8', 'p9'], ux: ['p5'], re: ['p10'], ms: [] };

function flatten(u: Unit, path: Unit[] = []): Array<{ unit: Unit; path: Unit[] }> {
  const here = [...path, u];
  return [{ unit: u, path: here }, ...(u.children ?? []).flatMap((c) => flatten(c, here))];
}
const ALL = flatten(ORG);
const byId = (id: string) => ALL.find((x) => x.unit.id === id)!;
const parentOf = (id: string) => byId(id).path.at(-2)?.id;
const descendants = (id: string) => flatten(byId(id).unit).map((x) => x.unit.id);
const initials = (n: string) =>
  n
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
const pathText = (unitId: string) =>
  byId(unitId)
    .path.slice(1)
    .map((u) => u.name)
    .join(' / ');
const person = (id: string) => PEOPLE.find((p) => p.id === id)!;

/* Role badges keep the product's colours but must stay readable (4.5:1): a colour that white text
   almost passes on is deepened slightly (at most a fifth); a light one (yellow, green) keeps its
   colour and takes the product's dark ink instead of white. */
const luminance = (rgb: number[]) =>
  rgb
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
function badgeColours(hex: string): { background: string; color?: string } {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  for (let k = 1; k >= 0.8; k -= 0.01) {
    const deeper = rgb.map((v) => Math.round(v * k));
    if (1.05 / (luminance(deeper) + 0.05) >= 4.5) return { background: `rgb(${deeper.join(' ')})` };
  }
  return { background: hex, color: 'var(--ink)' };
}

/* the product's line icons, drawn at 20px */
const I = {
  search: <path d="M9 15A6 6 0 1 0 9 3a6 6 0 0 0 0 12Zm8 2-3.8-3.8" />,
  plus: <path d="M10 4v12M4 10h12" />,
  more: (
    <>
      <circle cx="4.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="10" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  home: <path d="M3.5 9 10 3.5 16.5 9v7.5h-4.5v-5h-4v5H3.5Z" />,
  filter: <path d="M3 6h14M6 10h8M8.5 14h3" />,
  sort: <path d="M6 15V4m0 0L3.5 6.5M6 4l2.5 2.5M14 5v11m0 0-2.5-2.5M14 16l2.5-2.5" />,
  panel: <path d="M3 4.5h14v11H3Zm10 0v11" />,
  close: <path d="M5 5l10 10M15 5 5 15" />,
  back: <path d="M12 4 6 10l6 6" />,
};
const Icon = ({ d }: { d: ReactNode }) => (
  <svg viewBox="0 0 20 20" className={styles.svg} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

function Ring({ value }: { value: number }) {
  const r = 9;
  const c = 2 * Math.PI * r;
  return (
    <span className={styles.ring} aria-label={`${value}% match`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r={r} className={styles.ringTrack} />
        <circle cx="12" cy="12" r={r} className={styles.ringValue} strokeDasharray={`${(c * value) / 100} ${c}`} />
      </svg>
      <span>{value}%</span>
    </span>
  );
}

const Avatar = ({ p }: { p: Person }) => (
  <span className={styles.avatar} style={{ background: p.tone }} aria-hidden="true">
    {initials(p.name)}
  </span>
);

export function OrgNavigator({ onState, focus }: { onState?: (key: AnnotationKey) => void; focus?: number }) {
  const [unitId, setUnitId] = useState('root');
  const [roleId, setRoleId] = useState<string | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({ tech: true, pd: true });
  const [assigned, setAssigned] = useState(START);
  const [tab, setTab] = useState<'people' | 'skills'>('people');
  const [picking, setPicking] = useState(false);
  const [pickQuery, setPickQuery] = useState('');
  const [menu, setMenu] = useState<string | null>(null);
  const [readMore, setReadMore] = useState(false);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const [searchTab, setSearchTab] = useState<'units' | 'roles' | 'people'>('roles');
  const [depth, setDepth] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const report = useRef(onState);
  report.current = onState;
  const say = (k: AnnotationKey) => report.current?.(k);

  useEffect(() => {
    if (searching) searchRef.current?.focus();
  }, [searching]);

  const unitRoles = useMemo(() => {
    const ids = descendants(unitId);
    return ROLES.filter((r) => ids.includes(r.unit));
  }, [unitId]);
  const role = ROLES.find((r) => r.id === roleId) ?? null;
  const people = role ? assigned[role.id].map(person) : [];
  const candidates = role
    ? PEOPLE.filter((p) => !assigned[role.id].includes(p.id) && p.name.toLowerCase().includes(pickQuery.trim().toLowerCase())).sort((a, b) => b.match - a.match)
    : [];

  const selectUnit = (id: string) => {
    const sibling = unitId !== 'root' && id !== 'root' && id !== unitId && parentOf(id) === parentOf(unitId);
    setUnitId(id);
    setRoleId(null);
    setPicking(false);
    setMenu(null);
    setDepth(id === 'root' ? 1 : 1);
    say(id === 'root' ? 'overview' : sibling ? 'sibling' : 'unit');
  };
  const selectRole = (id: string) => {
    const r = ROLES.find((x) => x.id === id)!;
    if (!descendants(unitId).includes(r.unit)) setUnitId(r.unit);
    setRoleId(id);
    setTab('people');
    setPicking(false);
    setMenu(null);
    setReadMore(false);
    setDepth(2);
    say('role');
  };

  const q = query.trim().toLowerCase();
  const found = {
    units: ALL.slice(1).filter((x) => x.unit.name.toLowerCase().includes(q)),
    roles: ROLES.filter((r) => r.name.toLowerCase().includes(q)),
    people: PEOPLE.filter((p) => p.name.toLowerCase().includes(q)).map((p) => ({ p, roles: ROLES.filter((r) => assigned[r.id].includes(p.id)) })),
  };

  const crumbs: Array<{ id: string; name: string; kind: 'unit' | 'role' }> = [
    ...byId(unitId).path.map((u) => ({ id: u.id, name: u.name, kind: 'unit' as const })),
    ...(role ? [{ id: role.id, name: role.name, kind: 'role' as const }] : []),
  ];

  const tree = (u: Unit, level: number) => (
    <li key={u.id}>
      <div className={styles.treeRow} style={{ '--level': level } as CSSProperties}>
        {u.children ? (
          <button type="button" className={styles.chev} aria-label={open[u.id] ? `Collapse ${u.name}` : `Expand ${u.name}`} aria-expanded={!!open[u.id]} onClick={() => setOpen((o) => ({ ...o, [u.id]: !o[u.id] }))}>
            <span className={open[u.id] ? styles.chevOpen : undefined}>▸</span>
          </button>
        ) : (
          <span className={styles.chevSpace} />
        )}
        <button type="button" className={styles.unit} aria-current={unitId === u.id ? 'true' : undefined} onClick={() => selectUnit(u.id)}>
          <span className={styles.dot} style={{ background: u.colour }} />
          <span className={styles.ellipsis}>{u.name}</span>
        </button>
      </div>
      {u.children && open[u.id] && <ul className={styles.tree}>{u.children.map((c) => tree(c, level + 1))}</ul>}
    </li>
  );

  return (
    <div className={styles.app} data-depth={depth} data-search={searching} data-focus={focus}>
      <nav className={styles.rail} aria-hidden="true">
        <span className={styles.railLogo} />
        <span />
        <span />
        <span className={styles.railOn} />
        <span />
        <span />
        <span />
      </nav>

      {/* the path, kept above the layers (narrow screens) */}
      <ol className={styles.crumbs} aria-label="You are here">
        {crumbs.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              aria-current={i === crumbs.length - 1 ? 'location' : undefined}
              onClick={() => {
                setSearching(false);
                if (c.kind === 'role') return setDepth(2);
                selectUnit(c.id);
                if (c.id === 'root') setDepth(0);
              }}
            >
              {c.id === 'root' ? 'Organisation' : c.name}
            </button>
          </li>
        ))}
      </ol>

      {/* level 1 · the organisation */}
      <section className={styles.col1} aria-label="Organisation units">
        <header className={styles.head}>
          <strong className={styles.ellipsis}>{ORG.name}</strong>
          <button
            type="button"
            className={styles.icon}
            aria-label={searching ? 'Close search' : 'Search units, roles and employees'}
            aria-pressed={searching}
            onClick={() => {
              const next = !searching;
              setSearching(next);
              setDepth(1);
              if (next) say('search');
            }}
          >
            <Icon d={searching ? I.close : I.search} />
          </button>
          <button type="button" className={styles.icon} aria-label="Add unit (not part of this demo)" disabled>
            <Icon d={I.plus} />
          </button>
        </header>
        <div className={styles.body}>
          <button type="button" className={styles.overview} aria-current={unitId === 'root' ? 'true' : undefined} onClick={() => selectUnit('root')}>
            <Icon d={I.home} /> Overview
          </button>
          <ul className={styles.tree}>{ORG.children!.map((c) => tree(c, 0))}</ul>
        </div>
      </section>

      {/* the shared top bar over levels 2 and 3 */}
      <header className={styles.top}>
        {searching ? (
          <label className={styles.searchBox}>
            <Icon d={I.search} />
            <input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search units, roles or employees" aria-label="Search" />
            <button type="button" className={styles.searchClose} aria-label="Close search" onClick={() => { setSearching(false); setDepth(unitId === 'root' && !roleId ? 0 : roleId ? 2 : 1); }}>
              <Icon d={I.close} />
            </button>
          </label>
        ) : (
          <>
            <button type="button" className={styles.back} onClick={() => setDepth((d) => Math.max(0, d - 1))} aria-label="Back one level">
              <Icon d={I.back} />
            </button>
            <strong className={styles.ellipsis}>{unitId === 'root' ? 'Overview' : byId(unitId).unit.name}</strong>
            <span className={styles.topIcons} aria-hidden="true">
              <Icon d={I.plus} />
              <Icon d={I.more} />
              <Icon d={I.panel} />
            </span>
          </>
        )}
      </header>

      {searching ? (
        <section className={styles.colSearch} aria-label="Search results">
          <div className={styles.subhead}>
            <div className={styles.seg} role="tablist" aria-label="Result type">
              {(['units', 'roles', 'people'] as const).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={searchTab === t} onClick={() => setSearchTab(t)}>
                  {t === 'people' ? 'Employees' : t[0].toUpperCase() + t.slice(1)} <span className={styles.count}>{found[t].length}</span>
                </button>
              ))}
            </div>
            <span className={styles.icon} aria-hidden="true">
              <Icon d={I.filter} />
            </span>
          </div>
          <ul className={styles.results}>
            {searchTab === 'units' &&
              found.units.map(({ unit }) => (
                <li key={unit.id}>
                  <button type="button" onClick={() => { setSearching(false); selectUnit(unit.id); }}>
                    <span className={styles.dot} style={{ background: unit.colour }} />
                    <strong>{unit.name}</strong>
                    <span className={styles.path}>{pathText(unit.id)}</span>
                  </button>
                </li>
              ))}
            {searchTab === 'roles' &&
              found.roles.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => { setSearching(false); selectRole(r.id); }}>
                    <span className={styles.tintBadge} style={{ background: r.tint }}>{r.code}</span>
                    <strong>{r.name}</strong>
                    <span className={styles.path}>{pathText(r.unit)}</span>
                  </button>
                </li>
              ))}
            {searchTab === 'people' &&
              found.people.map(({ p, roles }) => (
                <li key={p.id}>
                  <button type="button" disabled={!roles.length} onClick={() => { if (roles[0]) { setSearching(false); selectRole(roles[0].id); } }}>
                    <Avatar p={p} />
                    <strong>{p.name}</strong>
                    <span className={styles.path}>{roles.length ? `${roles.map((r) => r.name).join(', ')} in ${byId(roles[0].unit).unit.name}` : 'Not assigned'}</span>
                  </button>
                </li>
              ))}
            {found[searchTab].length === 0 && <li className={styles.empty}>No results.</li>}
          </ul>
        </section>
      ) : (
        <>
          {/* level 2 · the unit's job roles */}
          <section className={styles.col2} aria-label="Job roles">
            <div className={styles.subhead}>
              <strong>Job Roles</strong> <span className={styles.count}>{unitRoles.length}</span>
              <span className={styles.icon} aria-hidden="true">
                <Icon d={I.filter} />
              </span>
              <span className={styles.spacer} />
              <span className={styles.icon} aria-hidden="true">
                <Icon d={I.plus} />
              </span>
            </div>
            <ul className={styles.roles}>
              {unitRoles.map((r) => (
                <li key={r.id}>
                  <button type="button" aria-current={roleId === r.id ? 'true' : undefined} onClick={() => selectRole(r.id)}>
                    <span className={styles.badge} style={badgeColours(r.colour)}>{r.code}</span>
                    <span className={styles.ellipsis}>{r.name}</span>
                    <span className={styles.stack}>
                      {assigned[r.id][0] && <Avatar p={person(assigned[r.id][0])} />}
                      {assigned[r.id].length > 1 && <span className={styles.more}>+{assigned[r.id].length - 1}</span>}
                    </span>
                  </button>
                </li>
              ))}
              {unitRoles.length === 0 && <li className={styles.empty}>No roles in this unit yet.</li>}
            </ul>
          </section>

          {/* level 3 · the role */}
          <section className={styles.col3} aria-label="Role">
            {role ? (
              <>
                <div className={styles.subhead}>
                  <strong className={styles.ellipsis}>{role.name}</strong>
                  <span className={styles.spacer} />
                  <span className={styles.icon} aria-hidden="true">
                    <Icon d={I.plus} />
                  </span>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon d={I.more} />
                  </span>
                </div>
                <div className={styles.body}>
                  <p className={styles.template}>
                    Based on template <span>{role.template}</span>
                  </p>
                  <p className={styles.desc}>
                    {readMore ? role.text : `${role.text.slice(0, 120)}${role.text.length > 120 ? '…' : ''}`}{' '}
                    {role.text.length > 120 && (
                      <button type="button" className={styles.link} onClick={() => setReadMore((r) => !r)}>
                        {readMore ? 'Read Less' : 'Read More'}
                      </button>
                    )}
                  </p>
                  <div className={styles.seg} role="tablist" aria-label="Role details">
                    <button type="button" role="tab" aria-selected={tab === 'people'} onClick={() => { setTab('people'); say('people'); }}>
                      Employees <span className={styles.count}>{people.length}</span>
                    </button>
                    <button type="button" role="tab" aria-selected={tab === 'skills'} onClick={() => { setTab('skills'); setPicking(false); say('skills'); }}>
                      Required Skills <span className={styles.count}>{role.skills.length}</span>
                    </button>
                  </div>
                </div>
                <div className={styles.sortRow} aria-hidden="true">
                  <Icon d={I.sort} /> Sort by
                </div>
                <div className={styles.body}>
                  {tab === 'people' ? (
                    <ul className={styles.people}>
                      <li className={styles.row}>
                        <button
                          type="button"
                          className={styles.assign}
                          aria-expanded={picking}
                          onClick={() => {
                            setPicking((p) => !p);
                            setPickQuery('');
                            setMenu(null);
                            say('assign');
                          }}
                        >
                          <span className={styles.ghost} aria-hidden="true" /> Assign Employee
                        </button>
                        {picking && (
                          <div className={styles.picker}>
                            <label className={styles.pickSearch}>
                              <Icon d={I.search} />
                              <input value={pickQuery} onChange={(e) => setPickQuery(e.target.value)} placeholder="Search" aria-label="Search employees" autoFocus />
                            </label>
                            <p className={styles.pickerLabel}>Best Matches</p>
                            {candidates.slice(0, 5).map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  setAssigned((a) => ({ ...a, [role.id]: [...a[role.id], p.id] }));
                                  setPicking(false);
                                  say('people');
                                }}
                              >
                                <Avatar p={p} /> <span className={styles.ellipsis}>{p.name}</span> <Ring value={p.match} />
                              </button>
                            ))}
                            {candidates.length === 0 && <p className={styles.empty}>No matches.</p>}
                          </div>
                        )}
                      </li>
                      {people.map((p) => (
                        <li key={p.id} className={styles.row} data-open={menu === p.id || undefined}>
                          <Avatar p={p} />
                          <span className={styles.personName}>{p.name}</span>
                          <Ring value={p.match} />
                          <button type="button" className={styles.icon} aria-label={`Options for ${p.name}`} aria-expanded={menu === p.id} onClick={() => setMenu((m) => (m === p.id ? null : p.id))}>
                            <Icon d={I.more} />
                          </button>
                          {menu === p.id && (
                            <div className={styles.menu}>
                              <button type="button" onClick={() => setMenu(null)}>
                                See Profile
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setAssigned((a) => ({ ...a, [role.id]: a[role.id].filter((x) => x !== p.id) }));
                                  setMenu(null);
                                }}
                              >
                                Unassign…
                              </button>
                              <button type="button" className={styles.danger} onClick={() => setMenu(null)}>
                                Delete Opening
                              </button>
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className={styles.skills}>
                      {role.skills.map(([s, lvl]) => (
                        <li key={s} className={styles.row}>
                          <span className={styles.personName}>{s}</span>
                          <span className={styles.level} aria-label={`Required level ${lvl} of 5`}>
                            {Array.from({ length: 5 }, (_, k) => (
                              <i key={k} className={k < lvl ? styles.on : undefined} />
                            ))}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            ) : (
              <div className={styles.placeholder}>Select a job role to see its employees and required skills.</div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
