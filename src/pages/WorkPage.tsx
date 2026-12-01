import { useLocation, useSearchParams } from 'react-router-dom';
import { usePageTitle } from './usePageTitle';
import { StatementSection } from '../components/compositions/StatementSection';
import { WorkIntro } from '../sections/work/WorkIntro';
import { WorkCollection } from '../sections/work/WorkCollection';
import { workCategoryLabels, workCollection, type WorkCategory } from '../content/projects';
import { WorkFilter, type FilterOption } from '../sections/work/WorkFilter';
import { workPage } from '../content/work';

/**
 * Work: the intro with the filter (All · Brand · UX/UI), the project collection newest first (its first projects stay on black, continuing
 * the intro), then a quiet closing toward contact.
 * In development, `/work?count=4` (or 8, 12) previews the collection with fewer projects.
 */
export function WorkPage() {
  usePageTitle(workPage.title);
  const { search } = useLocation();
  const count = import.meta.env.DEV ? Number(new URLSearchParams(search).get('count')) || undefined : undefined;
  const all = workCollection().slice(0, count);

  // the filter lives in the URL (?type=brand), so a filtered view can be shared
  const [params, setParams] = useSearchParams();
  const raw = params.get('type');
  const type: WorkCategory | null = raw === 'brand' || raw === 'ux' ? raw : null;
  const projects = type ? all.filter((p) => p.categories?.includes(type)) : all;
  const options: FilterOption[] = [
    { value: null, label: 'All', count: all.length },
    ...(Object.keys(workCategoryLabels) as WorkCategory[]).map((c) => ({
      value: c,
      label: workCategoryLabels[c],
      count: all.filter((p) => p.categories?.includes(c)).length,
    })),
  ];
  const choose = (v: WorkCategory | null) => {
    const next = new URLSearchParams(params);
    if (v) next.set('type', v);
    else next.delete('type');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <WorkIntro>
        <WorkFilter options={options} value={type} onChange={choose} />
      </WorkIntro>
      {/* keyed by the filter, so the cards animate in again when it changes */}
      <WorkCollection key={type ?? 'all'} projects={projects} label={workPage.collectionLabel} />
      <StatementSection
        id="work-closing"
        centered
        ending
        statements={workPage.closing.statements}
        supporting={workPage.closing.supporting}
        action={workPage.closing.action}
        more={workPage.closing.more}
      />
    </>
  );
}
