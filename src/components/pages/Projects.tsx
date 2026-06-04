import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import CodeList from '@/components/CodeList';
import PageHeader from '@/components/PageHeader';
import TagChip from '@/components/TagChip';
import { projectsBrowserContent } from '@/data/site';
import { projects } from '@/data/portfolio';
import type { ContentListVariant } from '@/types/content';

///////////////////////
//// PROJECTS TYPES ///
///////////////////////

// Type ProjectsProps: Makes the project list usable as a homepage section and standalone page.
type ProjectsProps = {
  heading?: string;
  backHref?: string;
  backLabel?: string;
  pageIntro?: boolean;
};

// Type ProjectCardSectionProps: Describes the short detail sections inside a project card.
type ProjectCardSectionProps = {
  title: string;
  items?: string[];
  listVariant?: ContentListVariant;
};

///////////////////////////////////
//// PROJECT CARD SECTION COMPONENT ///
///////////////////////////////////

// Component ProjectCardSection: Shows at most two list items per card section.
function ProjectCardSection({
  title,
  items,
  listVariant = 'terminal',
}: ProjectCardSectionProps) {
  const visibleItems = items?.filter((item) => hasText(item)) ?? [];

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <section className="portfolio-inner-panel project-card-section h-100">
      <h4 className="portfolio-panel-title panel-title">{title}</h4>
      <CodeList items={visibleItems} variant={listVariant} limit={2} className="mb-0" />
    </section>
  );
}

///////////////////////
//// PROJECT HELPERS ///
///////////////////////

// Method hasText: Checks whether optional text contains visible content.
function hasText(value?: string) {
  return Boolean(value?.trim());
}

// Method hasItems: Checks whether an optional list contains visible content.
function hasItems(items?: string[]) {
  return Boolean(items?.some((item) => hasText(item)));
}

///////////////////////////
//// PROJECTS COMPONENT ///
///////////////////////////

// Component Projects: Renders all project cards with metadata, summary, and actions.
export default function Projects({
  heading = projectsBrowserContent.defaultHeading,
  backHref,
  backLabel,
  pageIntro = false,
}: ProjectsProps) {
  return (
    <section id="projects" className={pageIntro ? 'section section-with-back-link' : 'section'}>
      {pageIntro ? (
        <PageHeader title={heading} backHref={backHref} backLabel={backLabel} />
      ) : (
        <Container>
          <div className="section-head-wrap portfolio-header">
            <Row className="align-items-end g-3 mb-4">
              <Col lg={9}>
                <h2 className="fw-bold mb-1">{heading}</h2>
              </Col>
            </Row>
          </div>
        </Container>
      )}

      <Container>
        <div className="portfolio-list">
          {projects.map((project) => (
            <article
              key={project.slug}
              id={`project-${project.slug}`}
              className="portfolio-list-item"
            >
              <div className="glass portfolio-card project-card d-flex flex-column">
                <div className="portfolio-card-body d-flex flex-column flex-grow-1">
                  <div className="portfolio-card-intro">
                    <div className="portfolio-card-intro-copy">
                      <div>
                        <p className="portfolio-kicker mb-1">
                          {projectsBrowserContent.cardCommandTemplate.replace('{slug}', project.slug)}
                        </p>
                        <h3 className="portfolio-title">{project.title}</h3>
                      </div>
                      <p className="section-copy portfolio-summary">{project.summary}</p>
                      {hasText(project.role) || hasText(project.timeline) ? (
                        <dl className="project-card-facts">
                          {hasText(project.role) ? (
                            <div>
                              <dt>{projectsBrowserContent.roleLabel}</dt>
                              <dd>{project.role}</dd>
                            </div>
                          ) : null}
                          {hasText(project.timeline) ? (
                            <div>
                              <dt>{projectsBrowserContent.timelineLabel}</dt>
                              <dd>{project.timeline}</dd>
                            </div>
                          ) : null}
                        </dl>
                      ) : null}
                    </div>
                    {hasItems(project.tags) ? (
                      <div className="portfolio-meta-cluster">
                        {project.tags?.filter((tag) => hasText(tag)).map((tag) => (
                          <TagChip key={tag}>{tag}</TagChip>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="project-card-section-grid">
                    <ProjectCardSection
                      title={projectsBrowserContent.goalLabel}
                      items={project.goal}
                      listVariant="plain"
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.planningLabel}
                      items={project.planning}
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.resultsLabel}
                      items={project.results}
                    />
                    <ProjectCardSection
                      title={projectsBrowserContent.overviewLabel}
                      items={project.overview}
                      listVariant="plain"
                    />
                  </div>

                  <div className="project-card-actions">
                    <Link href={`/projects/${project.slug}/`} className="btn btn-primary btn-sm">
                      {projectsBrowserContent.viewDetailsLabel}
                    </Link>
                    {project.links
                      ?.filter((link) => hasText(link.label) && hasText(link.href))
                      .map((link) => (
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
