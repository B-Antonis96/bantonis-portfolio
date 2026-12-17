import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import PageHeader from '@/components/layout/PageHeader';
import PortfolioActionRow from '@/components/ui/PortfolioActionRow';
import PortfolioCard from '@/components/ui/PortfolioCard';
import TagChip from '@/components/ui/TagChip';
import { projectsBrowserContent } from '@/data/site';
import { projects } from '@/data/portfolio';
import type { MediaItem, Project } from '@/data/portfolio';
import { getTextItems, hasText } from '@/utils/content';

///////////////////////
//// PROJECTS TYPES ///
///////////////////////

// Type ProjectsProps: Makes the project list usable as a homepage section and standalone page.
// Pass slugs to show only those projects, in that order, with a link to the full list.
type ProjectsProps = {
  heading?: string;
  backHref?: string;
  backLabel?: string;
  pageIntro?: boolean;
  slugs?: string[];
};

///////////////////////
//// PROJECT HELPERS ///
///////////////////////

// Method getProjectPreviewImage: Uses the first image media item as the compact project preview.
function getProjectPreviewImage(project: Project): MediaItem | undefined {
  return project.media?.find((item) => item.type === 'image');
}

// Method getVisibleProjects: Returns all projects, or only the requested slugs in the given order.
function getVisibleProjects(slugs?: string[]): Project[] {
  if (!slugs) {
    return projects;
  }

  return slugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
}

///////////////////////////
//// PROJECTS COMPONENT ///
///////////////////////////

// Component Projects: Renders compact project preview cards with media, metadata, and actions.
export default function Projects({
  heading = projectsBrowserContent.defaultHeading,
  backHref,
  backLabel,
  pageIntro = false,
  slugs,
}: ProjectsProps) {
  const visibleProjects = getVisibleProjects(slugs);

  return (
    <section id="projects" className={pageIntro ? 'section section-with-back-link' : 'section'}>
      {pageIntro ? (
        <PageHeader title={heading} backHref={backHref} backLabel={backLabel} />
      ) : (
        <Container>
          <div className="section-head-wrap portfolio-header">
            <Row className="align-items-end g-3 mb-4">
              <Col>
                <h2 className="fw-bold mb-1">{heading}</h2>
              </Col>
              {slugs ? (
                <Col xs="auto">
                  <Link href="/projects/" className="btn btn-outline-light btn-sm">
                    {projectsBrowserContent.allProjectsLabel}
                  </Link>
                </Col>
              ) : null}
            </Row>
          </div>
        </Container>
      )}

      <Container>
        <div className="portfolio-list project-preview-list">
          {visibleProjects.map((project) => {
            const previewImage = getProjectPreviewImage(project);
            const visibleTags = getTextItems(project.tags);

            return (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className="portfolio-list-item"
              >
                <PortfolioCard
                  className="project-card project-preview-card d-flex flex-column"
                  bodyClassName="project-preview-body d-flex flex-column flex-grow-1"
                  beforeBody={previewImage ? (
                    <Link
                      href={`/projects/${project.slug}/`}
                      className="project-preview-media"
                      aria-label={`View ${project.title} details`}
                    >
                      <Image
                        src={previewImage.src}
                        alt={previewImage.alt ?? project.title}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw"
                        className={previewImage.previewFit === 'contain'
                          ? 'project-preview-image project-preview-image-contain'
                          : 'project-preview-image'}
                      />
                    </Link>
                  ) : null}
                >
                  <div className="project-preview-copy">
                    <h3 className="portfolio-title">{project.title}</h3>
                    {hasText(project.timeline) ? (
                      <p className="footer-meta project-preview-timeline">
                        {project.timeline}
                      </p>
                    ) : null}
                  </div>

                  {visibleTags.length > 0 ? (
                    <div className="project-preview-tags">
                      {visibleTags.map((tag) => (
                        <TagChip key={tag}>{tag}</TagChip>
                      ))}
                    </div>
                  ) : null}

                  <PortfolioActionRow>
                    <Link href={`/projects/${project.slug}/`} className="btn btn-primary btn-sm">
                      {projectsBrowserContent.viewDetailsLabel}
                    </Link>
                  </PortfolioActionRow>
                </PortfolioCard>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
