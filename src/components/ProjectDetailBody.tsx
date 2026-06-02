import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import DetailPanel from '@/components/DetailPanel';
import ProjectMedia from '@/components/ProjectMedia';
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
