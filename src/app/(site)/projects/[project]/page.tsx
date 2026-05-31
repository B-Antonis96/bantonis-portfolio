import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { notFound } from 'next/navigation';

import DetailPanel from '@/components/DetailPanel';
import DocumentList from '@/components/DocumentList';
import SitePageShell from '@/components/SitePageShell';
import TagChip from '@/components/TagChip';
import { profile, projects } from '@/data/portfolio';
import { pageContent } from '@/data/site';

type PageProps = {
  params: Promise<{ project: string }>;
};

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

function getMetadataBase() {
  // Social previews need absolute image URLs once deployed.
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_URL;
  if (!siteUrl) {
    return undefined;
  }

  const normalizedSiteUrl = siteUrl.startsWith('http')
    ? siteUrl
    : `https://${siteUrl}`;

  try {
    return new URL(normalizedSiteUrl);
  } catch {
    return undefined;
  }
}

export function generateStaticParams() {
  // Prebuild the known project routes so detail pages stay static and fast.
  return projects.map((p) => ({ project: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { project: projectSlug } = await params;
  if (!projectSlug) return {};
  const project = getProject(projectSlug);
  if (!project) return {};
  const metadataBase = getMetadataBase();
  const imageUrls = metadataBase
    ? project.media
        .filter((m) => m.type === 'image')
        .map((m) => new URL(m.src, metadataBase).toString())
    : undefined;

  return {
    title: `${project.title} — ${profile.name}`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      ...(imageUrls && imageUrls.length > 0 ? { images: imageUrls } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { project: projectSlug } = await params;
  const project = getProject(projectSlug);
  const { projectDetail } = pageContent;

  if (!project) {
    // Guard against stale links or unknown slugs.
    notFound();
  }

  return (
    <SitePageShell>
      <section className="section">
        <Container>
          <div className="mb-4">
            <h1 className="fw-bold mb-2 project-detail-title">{project.title}</h1>
            <p className="project-detail-summary mb-0" style={{ maxWidth: 840 }}>
              {project.summary}
            </p>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <TagChip>{project.role}</TagChip>
              <TagChip>{project.timeline}</TagChip>
              {project.tags.map((tag) => (
                <TagChip key={tag}>{tag}</TagChip>
              ))}
            </div>
            <div className="mt-3 d-flex flex-wrap gap-2">
              <Link href="/projects" className="btn btn-amber btn-sm">
                {projectDetail.backToProjectsLabel}
              </Link>
            </div>
          </div>

          <Row className="g-4">
            <Col lg={7}>
              <DetailPanel title={projectDetail.sectionLabels.context} body={project.context} />
              <DetailPanel title={projectDetail.sectionLabels.contribution} items={project.contribution} />
              {project.teamContext ? (
                <DetailPanel title={projectDetail.sectionLabels.teamContext} body={project.teamContext} />
              ) : null}
              <DetailPanel title={projectDetail.sectionLabels.approach} items={project.approach} />
              <DetailPanel title={projectDetail.sectionLabels.results} items={project.results} />
              <DetailPanel title={projectDetail.sectionLabels.evidence} items={project.evidence} />

              <div className="mt-4">
                <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.media}</h2>
                <div className="media-grid">
                  {project.media.map((mediaItem) => {
                    if (mediaItem.type === 'image') {
                      return (
                        <figure key={mediaItem.src} className="media-card glass">
                          <Image
                            src={mediaItem.src}
                            alt={mediaItem.alt ?? project.title}
                            width={640}
                            height={420}
                            className="media-img"
                          />
                          {mediaItem.caption ? (
                            <figcaption className="media-caption p-3">
                              {mediaItem.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      );
                    }

                    if (mediaItem.type === 'video') {
                      return (
                        <figure key={mediaItem.src} className="media-card glass">
                          <video className="media-video" controls>
                            <source src={mediaItem.src} />
                          </video>
                          {mediaItem.caption ? (
                            <figcaption className="media-caption p-3">
                              {mediaItem.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      );
                    }

                    return (
                      <figure key={mediaItem.src} className="media-card glass">
                        <div className="media-embed">
                          <iframe
                            src={mediaItem.src}
                            title={mediaItem.caption ?? project.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                        {mediaItem.caption ? (
                          <figcaption className="media-caption p-3">
                            {mediaItem.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    );
                  })}
                </div>
              </div>
            </Col>

            <Col lg={5}>
              <DetailPanel title={projectDetail.sectionLabels.systemOverview} items={project.systemOverview} />

              <DetailPanel title={projectDetail.sectionLabels.stack}>
                <div className="d-flex flex-wrap gap-2">
                  {project.stack.map((stackItem) => (
                    <TagChip key={stackItem}>{stackItem}</TagChip>
                  ))}
                </div>
              </DetailPanel>

              <DetailPanel title={projectDetail.sectionLabels.documents}>
                <DocumentList
                  documents={project.documents ?? []}
                  emptyState={projectDetail.documentsEmptyState}
                />
              </DetailPanel>

              <DetailPanel title={projectDetail.sectionLabels.links}>
                {project.links.length > 0 ? (
                  <div className="d-flex flex-wrap gap-2">
                    {project.links.map((link) => (
                      <Button
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="sm"
                        variant="outline-light"
                      >
                        {link.label}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="section-copy section-copy-compact mb-0">
                    {projectDetail.linksEmptyState}
                  </p>
                )}
              </DetailPanel>
            </Col>
          </Row>
        </Container>
      </section>
    </SitePageShell>
  );
}
