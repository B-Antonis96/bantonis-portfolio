import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import TagChip from '@/components/TagChip';
import { projectsBrowserContent } from '@/data/site';
import { projects } from '@/data/portfolio';

type ProjectsProps = {
  heading?: string;
  subheading?: string;
  headerBelow?: React.ReactNode;
  pageIntro?: boolean;
};

export default function Projects({
  heading = projectsBrowserContent.defaultHeading,
  subheading = projectsBrowserContent.defaultSubheading,
  headerBelow,
  pageIntro = false,
}: ProjectsProps) {
  return (
    <section id="projects" className="section">
      <Container>
        <div className="section-head-wrap portfolio-header">
          <Row className="align-items-end g-3 mb-4">
            <Col lg={9}>
              {headerBelow ? <div className="mb-3">{headerBelow}</div> : null}
              <p className="portfolio-eyebrow mb-2">{projectsBrowserContent.eyebrow}</p>
              <h2 className={pageIntro ? 'fw-bold mb-2 project-detail-title' : 'fw-bold mb-1'}>
                {heading}
              </h2>
              <p
                className={pageIntro
                  ? 'project-detail-summary detail-summary-max mb-0'
                  : 'section-copy section-copy-compact mb-0'}
              >
                {subheading}
              </p>
            </Col>
          </Row>
        </div>

        <Row className="g-3 mb-4">
          {projectsBrowserContent.focusAreas.map((area, index) => (
            <Col key={area.label} md={4}>
              <div className="glass portfolio-focus-card h-100">
                <span className="portfolio-focus-index">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="portfolio-focus-title">{area.label}</h3>
                <p className="portfolio-focus-copy mb-0">{area.description}</p>
              </div>
            </Col>
          ))}
        </Row>

        <Row className="g-3">
          {projects.map((project) => (
            <Col key={project.slug} md={6}>
              <article className="glass portfolio-card project-card d-flex flex-column">
                <div className="portfolio-command-bar">
                  <p className="portfolio-command mb-0">
                    {projectsBrowserContent.cardCommandTemplate.replace('{slug}', project.slug)}
                  </p>
                </div>

                <div className="portfolio-card-body d-flex flex-column flex-grow-1">
                  <div className="portfolio-card-top">
                    <div>
                      <p className="portfolio-kicker mb-1">{project.role}</p>
                      <h3 className="portfolio-title">{project.title}</h3>
                    </div>
                    <div className="portfolio-meta-cluster">
                      <TagChip>{project.timeline}</TagChip>
                      {project.tags.map((tag) => (
                        <TagChip key={tag}>{tag}</TagChip>
                      ))}
                    </div>
                  </div>

                  <p className="section-copy portfolio-summary">{project.summary}</p>

                  <div className="portfolio-inner-panel mb-3">
                    <h4 className="portfolio-panel-title panel-title">
                      {projectsBrowserContent.contributionLabel}
                    </h4>
                    <ul className="code-list mb-0">
                      {project.contribution.slice(0, 2).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="portfolio-stack-strip mt-auto">
                    <span className="portfolio-stack-label">{projectsBrowserContent.stackLabel}</span>
                    <div className="portfolio-stack-tags">
                      {project.stack.slice(0, 5).map((stackItem) => (
                        <TagChip key={stackItem} className="portfolio-stack-chip">
                          {stackItem}
                        </TagChip>
                      ))}
                    </div>
                  </div>

                  <div className="project-card-actions">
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
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
