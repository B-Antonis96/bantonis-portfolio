import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import DetailPanel from '@/components/DetailPanel';
import ProjectMedia from '@/components/ProjectMedia';
import type { Project } from '@/data/portfolio';
import { pageContent } from '@/data/site';

/////////////////////////////
//// PROJECT DETAIL TYPES ///
/////////////////////////////

// Type ProjectDetailBodyProps: Defines the project shown on the detail page.
type ProjectDetailBodyProps = {
  project: Project;
};

// Type ProjectSection: Normalizes different project fields into the same panel format.
type ProjectSection = {
  key: string;
  title: string;
  body?: string;
  items?: string[];
};

///////////////////////////////
//// PROJECT DETAIL HELPERS ///
///////////////////////////////

// Method hasText: Checks whether optional text contains visible content.
function hasText(value?: string) {
  return Boolean(value?.trim());
}

// Method hasItems: Checks whether an optional list contains renderable items.
function hasItems(items?: string[]) {
  return Boolean(items && items.length > 0);
}

// Method hasSectionContent: Keeps only titled sections with text or list content.
function hasSectionContent(section: ProjectSection) {
  return hasText(section.title) && (hasText(section.body) || hasItems(section.items));
}

/////////////////////////////////////
//// PROJECT DETAIL BODY COMPONENT ///
/////////////////////////////////////

// Component ProjectDetailBody: Builds the main and side sections of a project detail page.
export default function ProjectDetailBody({ project }: ProjectDetailBodyProps) {
  const { projectDetail } = pageContent;

  // Block primarySections: Bundles the main project parts for the left column.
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

  // Block overviewSections: Bundles supporting project information for the right column.
  const overviewSections: ProjectSection[] = [
    {
      key: 'systemOverview',
      title: projectDetail.sectionLabels.systemOverview,
      items: project.systemOverview,
    },
    {
      key: 'callout',
      title: project.callout?.title ?? '',
      body: project.callout?.body,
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
