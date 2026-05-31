import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import TagChip from '@/components/TagChip';
import { projectsBrowserContent } from '@/data/site';
import { projects } from '@/data/portfolio';

type ProjectsProps = {
  featuredOnly?: boolean;
  limit?: number;
  heading?: string;
  subheading?: string;
  headerBelow?: React.ReactNode;
  pageIntro?: boolean;
};

export default function Projects({
  featuredOnly = false,
  limit,
  heading = projectsBrowserContent.defaultHeading,
  subheading = projectsBrowserContent.defaultSubheading,
  headerBelow,
  pageIntro = false,
}: ProjectsProps) {
  const baseProjects = featuredOnly ? projects.filter((project) => project.featured) : projects;
  const visibleProjects = limit ? baseProjects.slice(0, limit) : baseProjects;

  return (
    <section id="projects" className="section">
      <Container>
        <div className="section-head-wrap">
          <Row className="align-items-end g-3 mb-3">
            <Col md={8}>
              <h2 className={pageIntro ? 'fw-bold mb-2 project-detail-title' : 'fw-bold mb-1'}>
                {heading}
              </h2>
              <p
                className={pageIntro ? 'project-detail-summary mb-0' : 'section-copy section-copy-compact mb-0'}
                style={pageIntro ? { maxWidth: 840 } : undefined}
              >
                {subheading}
              </p>
              {headerBelow ? <div className="mt-3">{headerBelow}</div> : null}
            </Col>
          </Row>
        </div>

        <Row className="g-3">
          {visibleProjects.map((project) => (
            <Col key={project.slug} md={6}>
              <div className="glass project-card h-100 p-4 d-flex flex-column">
                <h3 className="project-title fw-semibold">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-meta">
                  <span>{project.role}</span>
                  <span className="project-meta-separator" aria-hidden="true">
                    •
                  </span>
                  <span>{project.timeline}</span>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <TagChip key={tag}>{tag}</TagChip>
                  ))}
                </div>

                <div className="mb-3">
                  <div className="fw-semibold mb-2">Contribution</div>
                  <ul className="project-highlights mb-0">
                    {project.contribution.slice(0, 2).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="d-flex flex-wrap gap-2 mt-auto">
                  <Link href={`/projects/${project.slug}`} className="btn btn-primary btn-sm">
                    {projectsBrowserContent.viewDetailsLabel}
                  </Link>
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
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
