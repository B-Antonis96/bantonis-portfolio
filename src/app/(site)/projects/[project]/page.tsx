import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import { notFound } from 'next/navigation';

import { projects } from '@/data/portfolio';

type PageProps = {
  params: Promise<{ project: string }>;
};

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { project: projectSlug } = await params;
  if (!projectSlug) return {};
  const project = getProject(projectSlug);
  if (!project) return {};
  return {
    title: `${project.title} — Bryan Antonis`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.media
        .filter((m) => m.type === 'image')
        .map((m) => m.src),
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { project: projectSlug } = await params;
  const project = getProject(projectSlug);

  if (!project) {
    notFound();
  }

  return (
    <main id="main" className="section">
      <Container>
        <div className="mb-4">
          <div>
            <h1 className="fw-bold mb-2">{project.title}</h1>
            <p className="text-muted-custom mb-0" style={{ maxWidth: 760 }}>
              {project.summary}
            </p>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <span className="meta-chip">{project.role}</span>
              <span className="meta-chip">{project.timeline}</span>
            </div>
            <div className="mt-3">
              <Link href="/projects" className="btn btn-amber">
                Back to projects
              </Link>
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {project.tags.map((t) => (
            <Badge key={t} className="badge-soft">
              {t}
            </Badge>
          ))}
        </div>

        <Row className="g-4">
          <Col lg={7}>
            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Context</h2>
              <p className="text-muted-custom mb-0">{project.context}</p>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Goals</h2>
              <ul className="text-muted-custom mb-0">
                {project.goals.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Approach</h2>
              <ul className="text-muted-custom mb-0">
                {project.approach.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Results</h2>
              <ul className="text-muted-custom mb-0">
                {project.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Risks & Mitigations</h2>
              <ul className="text-muted-custom mb-0">
                {project.risks.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <h2 className="h5 fw-semibold mb-3">Media</h2>
              <div className="media-grid">
                {project.media.map((m) => {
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
                          <figcaption className="text-muted-custom small p-3">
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
                          <figcaption className="text-muted-custom small p-3">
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
                        <figcaption className="text-muted-custom small p-3">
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
              <h2 className="h5 fw-semibold mb-3">System Overview</h2>
              <ul className="text-muted-custom mb-0">
                {project.systemOverview.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Tech Stack</h2>
              <div className="d-flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="stack-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3">Key Highlights</h2>
              <ul className="text-muted-custom mb-0">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4">
              <h2 className="h5 fw-semibold mb-3">Links</h2>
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
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  );
}
