import Container from 'react-bootstrap/Container';
import { notFound } from 'next/navigation';

import PageHeader from '@/components/layout/PageHeader';
import SitePageShell from '@/components/layout/SitePageShell';
import ProjectDetailBody from '@/components/project/ProjectDetailBody';
import { profile, projects } from '@/data/portfolio';
import { pageContent, siteMetadata } from '@/data/site';
import { getMetadataBase } from '@/utils/metadata';

type PageProps = {
  params: Promise<{ project: string }>;
};

/////////////////////////////////
//// PROJECT DETAIL PAGE HELPERS ///
/////////////////////////////////

// Method getProject: Finds a project by the slug from the route.
function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/////////////////////////////////////
//// PROJECT DETAIL STATIC ROUTES ///
/////////////////////////////////////

// Method generateStaticParams: Builds all known project detail routes statically.
export function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }));
}

////////////////////////////////////
//// PROJECT DETAIL PAGE METADATA ///
////////////////////////////////////

// Method generateMetadata: Creates project-specific SEO and Open Graph metadata.
export async function generateMetadata({ params }: PageProps) {
  const { project: projectSlug } = await params;
  if (!projectSlug) return {};
  const project = getProject(projectSlug);
  if (!project) return {};
  const metadataBase = getMetadataBase();
  // Block socialImage: Uses the first project screenshot, or the profile image when a project has none.
  const imagePath =
    project.media?.find((m) => m.type === 'image')?.src ?? siteMetadata.socialImagePath;
  const imageUrls = metadataBase ? [new URL(imagePath, metadataBase).toString()] : undefined;

  return {
    title: `${project.title} - ${profile.name}`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      ...(imageUrls ? { images: imageUrls } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.summary,
      ...(imageUrls ? { images: imageUrls } : {}),
    },
  };
}

/////////////////////////////////////
//// PROJECT DETAIL PAGE COMPONENT ///
/////////////////////////////////////

// Component ProjectDetailPage: Renders the detail page or falls back to notFound for unknown slugs.
export default async function ProjectDetailPage({ params }: PageProps) {
  const { project: projectSlug } = await params;
  const project = getProject(projectSlug);
  const { projectDetail } = pageContent;

  if (!project) {
    notFound();
  }

  return (
    <SitePageShell>
      <section className="section section-with-back-link">
        <PageHeader
          title={project.title}
          backHref={`/projects/#project-${project.slug}`}
          backLabel={projectDetail.backToProjectsLabel}
        />

        <Container>
          <ProjectDetailBody project={project} />
        </Container>
      </section>
    </SitePageShell>
  );
}
