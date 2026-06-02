import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import FocusCard from '@/components/FocusCard';
import TagChip from '@/components/TagChip';
import { projectsBrowserContent } from '@/data/site';
import { projects, type MediaItem } from '@/data/portfolio';

type ProjectsProps = {
  heading?: string;
  subheading?: string;
  headerBelow?: React.ReactNode;
  pageIntro?: boolean;
};

type ProjectCardSectionProps = {
  title: string;
  items?: string[];
};

function formatMediaCount(media?: MediaItem[]) {
  const count = media?.length ?? 0;

  if (count === 0) {
    return projectsBrowserContent.noMediaLabel;
  }

  return count === 1 ? '1 item' : `${count} items`;
}

function getMediaItems(media?: MediaItem[]) {
  return media?.map((mediaItem) => mediaItem.caption ?? mediaItem.alt ?? mediaItem.type) ?? [];
}

function ProjectCardSection({ title, items }: ProjectCardSectionProps) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="portfolio-inner-panel project-card-section h-100">
      <h4 className="portfolio-panel-title panel-title">{title}</h4>
      <ul className="code-list mb-0">
        {items.slice(0, 2).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function Projects({
  heading = projectsBrowserContent.defaultHeading,
  subheading = projectsBrowserContent.defaultSubheading,
  headerBelow,
  pageIntro = false,
}: ProjectsProps) {
  return (
    <section id="projects" className={pageIntro ? 'section section-with-back-link' : 'section'}>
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
          {projectsBrowserContent.focusAreas.map((area) => (
            <Col key={area.label} md={4}>
              <FocusCard title={area.label} description={area.description} />
            </Col>
          ))}
        </Row>

        <div className="portfolio-list">
          {projects.map((project) => (
            <article key={project.slug} className="portfolio-list-item">
              <div className="glass portfolio-card project-card d-flex flex-column">
                <div className="portfolio-command-bar">
                  <p className="portfolio-command mb-0">
                    {projectsBrowserContent.cardCommandTemplate.replace('{slug}', project.slug)}
                  </p>
                </div>

                <div className="portfolio-card-body d-flex flex-column flex-grow-1">
                  <div className="portfolio-card-top">
                    <h3 className="portfolio-title">{project.title}</h3>
                    <div className="portfolio-meta-cluster">
                      {project.tags.map((tag) => (
                        <TagChip key={tag}>{tag}</TagChip>
                      ))}
                    </div>
                  </div>

                  <dl className="project-card-facts">
                    <div>
                      <dt>{projectsBrowserContent.roleLabel}</dt>
                      <dd>{project.role}</dd>
                    </div>
                    <div>
                      <dt>{projectsBrowserContent.timelineLabel}</dt>
                      <dd>{project.timeline}</dd>
                    </div>
                    <div>
                      <dt>{projectsBrowserContent.mediaLabel}</dt>
                      <dd>{formatMediaCount(project.media)}</dd>
                    </div>
                  </dl>

                  <p className="section-copy portfolio-summary">{project.summary}</p>

                  <div className="project-card-section-grid">
                    <ProjectCardSection
                      title={projectsBrowserContent.goalLabel}
                      items={project.context}
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.planningLabel}
                      items={project.approach}
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.resultsLabel}
                      items={project.results}
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.overviewLabel}
                      items={project.systemOverview}
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.mediaLabel}
                      items={getMediaItems(project.media)}
                    />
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
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
