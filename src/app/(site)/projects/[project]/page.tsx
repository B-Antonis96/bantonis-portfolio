import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { notFound } from 'next/navigation';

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
    <main id="main" className="section">
      <Container>
        <div className="mb-4">
          <div>
            <h1 className="fw-bold mb-2 project-detail-title">{project.title}</h1>
            <p className="project-detail-summary mb-0" style={{ maxWidth: 760 }}>
              {project.summary}
            </p>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <TagChip>{project.role}</TagChip>
              <TagChip>{project.timeline}</TagChip>
            </div>
            <div className="mt-3">
              <Link href="/projects" className="btn btn-amber">
                {projectDetail.backToProjectsLabel}
              </Link>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {project.tags.map((t) => (
            <TagChip key={t}>{t}</TagChip>
          ))}
        </div>

        <Row className="g-4">
          <Col lg={7}>
            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.context}</h2>
              <p className="section-copy mb-0">{project.context}</p>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.goals}</h2>
              <ul className="code-list mb-0">
                {project.goals.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.approach}</h2>
              <ul className="code-list mb-0">
                {project.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.results}</h2>
              <ul className="code-list mb-0">
                {project.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.risks}</h2>
              <ul className="code-list mb-0">
                {project.risks.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.media}</h2>
              <div className="media-grid">
                {project.media.map((m) => {
                  // Media is data-driven so the page can mix images, videos, and embeds per project.
                  if (m.type === 'image') {
                    return (
                      <figure key={m.src} className="media-card glass">
                        <Image
                          src={m.src}
                          alt={m.alt ?? project.title}
                          width={640}
                          height={420}
                          className="media-img"
                        />
                        {m.caption && (
                          <figcaption className="media-caption p-3">
                            {m.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }

                  if (m.type === 'video') {
                    return (
                      <figure key={m.src} className="media-card glass">
                        <video className="media-video" controls>
                          <source src={m.src} />
                        </video>
                        {m.caption && (
                          <figcaption className="media-caption p-3">
                            {m.caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  }

                  return (
                    <figure key={m.src} className="media-card glass">
                      <div className="media-embed">
                        <iframe
                          src={m.src}
                          title={m.caption ?? project.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      {m.caption && (
                        <figcaption className="media-caption p-3">
                          {m.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                })}
              </div>
            </div>
          </Col>

          <Col lg={5}>
            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.systemOverview}</h2>
              <ul className="code-list mb-0">
                {project.systemOverview.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.stack}</h2>
              <div className="d-flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <TagChip key={s}>{s}</TagChip>
                ))}
              </div>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.highlights}</h2>
              <ul className="code-list mb-0">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{projectDetail.sectionLabels.links}</h2>
              {project.links.length > 0 ? (
                <div className="d-flex flex-wrap gap-2">
                  {project.links.map((l) => (
                    <Button
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="sm"
                      variant="outline-light"
                    >
                      {l.label}
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="section-copy section-copy-compact mb-0">
                  {projectDetail.linksEmptyState}
                </p>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}
