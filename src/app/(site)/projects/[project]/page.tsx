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

function formatProjectCommand(template: string, slug: string) {
  return template.replace('{slug}', slug);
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
  const detailCommand = (template: string) => formatProjectCommand(template, projectSlug);

  if (!project) {
    // Guard against stale links or unknown slugs.
    notFound();
  }

  return (
    <SitePageShell>
      <section className="section">
        <Container>
          <div className="section-head-wrap portfolio-header">
            <Row className="align-items-end g-3 mb-4">
              <Col lg={9}>
                <Link href="/projects" className="page-back-link mb-3">
                  {projectDetail.backToProjectsLabel}
                </Link>
                <p className="portfolio-eyebrow mb-2">{projectDetail.eyebrow}</p>
                <h1 className="fw-bold mb-2 project-detail-title">{project.title}</h1>
                <p className="project-detail-summary detail-summary-max mb-0">
                  {project.summary}
                </p>
              </Col>
            </Row>
          </div>

          <Row className="g-3 mb-4">
            <Col md={4}>
              <div className="glass portfolio-focus-card h-100">
                <span className="portfolio-focus-index">01</span>
                <h2 className="portfolio-focus-title">{projectDetail.focusCardLabels.role}</h2>
                <p className="portfolio-focus-copy mb-0">{project.role}</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="glass portfolio-focus-card h-100">
                <span className="portfolio-focus-index">02</span>
                <h2 className="portfolio-focus-title">{projectDetail.focusCardLabels.timeline}</h2>
                <p className="portfolio-focus-copy mb-0">{project.timeline}</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="glass portfolio-focus-card h-100">
                <span className="portfolio-focus-index">03</span>
                <h2 className="portfolio-focus-title">{projectDetail.focusCardLabels.evidence}</h2>
                <div className="portfolio-stack-tags">
                  {project.tags.map((tag) => (
                    <TagChip key={tag}>{tag}</TagChip>
                  ))}
                </div>
              </div>
            </Col>
          </Row>

          <Row className="g-4">
            <Col lg={7}>
              <DetailPanel
                title={projectDetail.sectionLabels.context}
                command={detailCommand(projectDetail.commandTemplates.context)}
                body={project.context}
              />
              <DetailPanel
                title={projectDetail.sectionLabels.contribution}
                command={detailCommand(projectDetail.commandTemplates.contribution)}
                items={project.contribution}
              />
              {project.teamContext ? (
                <DetailPanel
                  title={projectDetail.sectionLabels.teamContext}
                  command={detailCommand(projectDetail.commandTemplates.teamContext)}
                  body={project.teamContext}
                />
              ) : null}
              <DetailPanel
                title={projectDetail.sectionLabels.approach}
                command={detailCommand(projectDetail.commandTemplates.approach)}
                items={project.approach}
              />
              <DetailPanel
                title={projectDetail.sectionLabels.results}
                command={detailCommand(projectDetail.commandTemplates.results)}
                items={project.results}
              />
              <DetailPanel
                title={projectDetail.sectionLabels.evidence}
                command={detailCommand(projectDetail.commandTemplates.evidence)}
                items={project.evidence}
              />

              <div className="mt-4">
                <div className="portfolio-command-bar mb-3">
                  <p className="portfolio-command mb-0">
                    {detailCommand(projectDetail.commandTemplates.media)}
                  </p>
                </div>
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
              <DetailPanel
                title={projectDetail.sectionLabels.systemOverview}
                command={detailCommand(projectDetail.commandTemplates.systemOverview)}
                items={project.systemOverview}
              />

              <DetailPanel
                title={projectDetail.sectionLabels.stack}
                command={detailCommand(projectDetail.commandTemplates.stack)}
              >
                <div className="portfolio-stack-tags">
                  {project.stack.map((stackItem) => (
                    <TagChip key={stackItem} className="portfolio-stack-chip">
                      {stackItem}
                    </TagChip>
                  ))}
                </div>
              </DetailPanel>

              <DetailPanel
                title={projectDetail.sectionLabels.documents}
                command={detailCommand(projectDetail.commandTemplates.documents)}
              >
                <DocumentList
                  documents={project.documents ?? []}
                  emptyState={projectDetail.documentsEmptyState}
                />
              </DetailPanel>

              <DetailPanel
                title={projectDetail.sectionLabels.links}
                command={detailCommand(projectDetail.commandTemplates.links)}
              >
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
