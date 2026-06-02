import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import DetailPanel from '@/components/DetailPanel';
import FocusCard from '@/components/FocusCard';
import ProjectImageCarousel from '@/components/ProjectImageCarousel';
import type { Project } from '@/data/portfolio';
import { pageContent } from '@/data/site';

type ProjectDetailBodyProps = {
  project: Project;
};

type ProjectSection = {
  key: string;
  title: string;
  body?: string;
  items?: string[];
};

function hasText(value?: string) {
  return Boolean(value?.trim());
}

function hasItems(items?: string[]) {
  return Boolean(items && items.length > 0);
}

function hasSectionContent(section: ProjectSection) {
  return hasText(section.body) || hasItems(section.items);
}

function formatMediaCount(project: Project) {
  const count = project.media?.length ?? 0;

  if (count === 0) {
    return 'No media';
  }

  return count === 1 ? '1 item' : `${count} items`;
}

function ProjectMedia({ project }: { project: Project }) {
  const media = project.media ?? [];
  const imageMedia = media.filter((mediaItem) => mediaItem.type === 'image');
  const otherMedia = media.filter((mediaItem) => mediaItem.type !== 'image');

  if (media.length === 0) {
    return null;
  }

  return (
    <section className="project-detail-media-section">
      <h2 className="portfolio-panel-title panel-title project-detail-media-title">
        {pageContent.projectDetail.sectionLabels.media}
      </h2>
      <ProjectImageCarousel images={imageMedia} fallbackAlt={project.title} />

      {otherMedia.length > 0 ? (
        <div className="media-grid">
          {otherMedia.map((mediaItem) => {
            if (mediaItem.type === 'video') {
              return (
                <figure key={mediaItem.src} className="media-card glass">
                  <video className="media-video" controls>
                    <source src={mediaItem.src} />
                  </video>
                  {mediaItem.caption ? (
                    <figcaption className="media-caption p-3">{mediaItem.caption}</figcaption>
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
                  <figcaption className="media-caption p-3">{mediaItem.caption}</figcaption>
                ) : null}
              </figure>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

export default function ProjectDetailBody({ project }: ProjectDetailBodyProps) {
  const { projectDetail } = pageContent;
  const primarySections: ProjectSection[] = [
    {
      key: 'context',
      title: projectDetail.sectionLabels.context,
      items: project.context,
    },
    {
      key: 'approach',
      title: projectDetail.sectionLabels.approach,
      items: project.approach,
    },
    {
      key: 'results',
      title: projectDetail.sectionLabels.results,
      items: project.results,
    },
  ].filter(hasSectionContent);
  const overviewSections: ProjectSection[] = [
    {
      key: 'systemOverview',
      title: projectDetail.sectionLabels.systemOverview,
      items: project.systemOverview,
    },
  ].filter(hasSectionContent);

  return (
    <>
      <Row className="g-3 mb-4">
        <Col md={4}>
          <FocusCard
            title={projectDetail.focusCardLabels.role}
            description={project.role}
            titleAs="h2"
          />
        </Col>
        <Col md={4}>
          <FocusCard
            title={projectDetail.focusCardLabels.timeline}
            description={project.timeline}
            titleAs="h2"
          />
        </Col>
        <Col md={4}>
          <FocusCard
            title={projectDetail.focusCardLabels.media}
            description={formatMediaCount(project)}
            titleAs="h2"
          />
        </Col>
      </Row>

      <Row className="g-4 project-detail-layout">
        <Col lg={7}>
          <div className="project-detail-section-stack">
            {primarySections.map((section) => (
              <DetailPanel
                key={section.key}
                title={section.title}
                body={section.body}
                items={section.items}
              />
            ))}
          </div>
        </Col>

        <Col lg={5}>
          <aside className="project-detail-sidebar" aria-label={projectDetail.sidebarLabel}>
            {overviewSections.map((section) => (
              <DetailPanel
                key={section.key}
                title={section.title}
                body={section.body}
                items={section.items}
              />
            ))}
          </aside>
        </Col>
      </Row>

      <ProjectMedia project={project} />
    </>
  );
}
