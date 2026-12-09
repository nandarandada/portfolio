import { BackToTop } from '../components/layout/BackToTop';
import { useParams } from 'react-router-dom';
import { PlaceholderPage } from './PlaceholderPage';
import { findProject, workTypeLabels } from '../content/projects';
import { Suspense } from 'react';
import { caseFooterColors, caseStudies, readyCase } from './cases';
import { t } from '../i18n/translate';

/** /work/[slug]: the designed case study when there is one, otherwise a placeholder page. */
export function ProjectPage() {
  const { slug = '' } = useParams();
  const project = findProject(slug);
  if (!project) return <NotFoundPage />;
  // already downloaded (a saved page being taken over, or the build saving it): drawn directly,
  // so the page is taken over in one pass with the rest of the site
  const Ready = readyCase(project.slug);
  if (Ready)
    return (
      <>
        <Ready />
        <BackToTop />
      </>
    );
  const CaseStudy = caseStudies[project.slug];
  if (CaseStudy)
    return (
      <>
        {/* while the case downloads, its own page colour holds the space */}
        <Suspense fallback={<div style={{ minHeight: '100vh', background: caseFooterColors[project.slug] }} aria-busy="true" />}>
          <CaseStudy />
        </Suspense>
        <BackToTop />
      </>
    );
  const note = project.placeholder
    ? t('Placeholder project, used while real work is being added.')
    : `${workTypeLabels[project.workType]}. This project story is in progress.`;
  return <PlaceholderPage title={project.title} note={note} />;
}

export function NotFoundPage() {
  return <PlaceholderPage title={t("Page not found")} note={t("This page doesn’t exist.")} />;
}
