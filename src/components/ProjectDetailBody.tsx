import DetailPanel from '@/components/DetailPanel';
import DocumentList from '@/components/DocumentList';
import ProjectMedia from '@/components/ProjectMedia';
import TagChip from '@/components/TagChip';
import type { ExternalLink, Project } from '@/data/portfolio';
import { pageContent, projectsBrowserContent } from '@/data/site';
import type { ContentListVariant } from '@/types/content';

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
  listVariant?: ContentListVariant;
  children?: React.ReactNode;
};

///////////////////////////////
//// PROJECT DETAIL HELPERS ///
///////////////////////////////

// Method hasText: Checks whether optional text contains visible content.
function hasText(value?: string) {
  return Boolean(value?.trim());
}

// Method getItems: Removes empty strings so optional sections cannot render blank rows.
function getItems(items?: string[]) {
  return items?.filter((item) => hasText(item)) ?? [];
}

// Method hasItems: Checks whether an optional list contains renderable items.
function hasItems(items?: string[]) {
  return getItems(items).length > 0;
}

// Method getLinks: Removes incomplete links so optional actions cannot render broken anchors.
function getLinks(links?: ExternalLink[]) {
  return links?.filter((link) => hasText(link.label) && hasText(link.href)) ?? [];
}

// Method hasSectionContent: Keeps only titled sections with text or list content.
function hasSectionContent(section: ProjectSection) {
  return hasText(section.title) && (hasText(section.body) || hasItems(section.items) || Boolean(section.children));
}

// Method getSectionWeight: Estimates visual height so two project columns stay balanced.
function getSectionWeight(section: ProjectSection) {
  const bodyWeight = section.body ? section.body.length / 180 : 0;
  const itemWeight = getItems(section.items).reduce((total, item) => total + Math.max(1, item.length / 110), 0);
  const childrenWeight = section.children ? 3 : 0;

  return 1 + bodyWeight + itemWeight + childrenWeight;
}

// Method splitSections: Greedily balances variable project sections across two columns.
function splitSections(sections: ProjectSection[]) {
  const columns: [ProjectSection[], ProjectSection[]] = [[], []];
  const weights: [number, number] = [0, 0];

  sections.forEach((section) => {
    const targetColumn = weights[0] <= weights[1] ? 0 : 1;

    columns[targetColumn].push(section);
    weights[targetColumn] += getSectionWeight(section);
  });

  return columns;
}

//////////////////////////////////
//// DETAIL TAG STRIP COMPONENT ///
//////////////////////////////////

// Component DetailTagStrip: Shows project tags and stack chips with the same compact structure.
function DetailTagStrip({
  label,
  tags,
  className,
}: {
  label: string;
  tags?: string[];
  className?: string;
}) {
  const visibleTags = getItems(tags);

  if (visibleTags.length === 0) {
    return null;
  }

  return (
    <div className={`portfolio-stack-strip project-detail-tag-strip${className ? ` ${className}` : ''}`}>
      <span className="portfolio-stack-label">{label}</span>
      <div className="portfolio-stack-tags">
        {visibleTags.map((tag) => (
          <TagChip key={tag} className="portfolio-stack-chip">
            {tag}
          </TagChip>
        ))}
      </div>
    </div>
  );
}

/////////////////////////////////
//// PROJECT SUMMARY COMPONENT ///
/////////////////////////////////

// Component ProjectSummary: Renders required summary plus optional facts, tags, and links.
function ProjectSummary({ project }: ProjectDetailBodyProps) {
  const { projectDetail } = pageContent;
  const visibleLinks = getLinks(project.links);
  const hasFacts = hasText(project.role) || hasText(project.timeline);

  return (
    <section className="project-detail-summary">
      <h2 className="portfolio-panel-title panel-title">
        {projectDetail.sectionLabels.summary}
      </h2>
      <p className="section-copy mb-0">{project.summary}</p>

      {hasFacts ? (
        <dl className="project-card-facts project-detail-facts">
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

      <DetailTagStrip label={projectDetail.sectionLabels.tags} tags={project.tags} />

      {visibleLinks.length > 0 ? (
        <div className="project-card-actions project-detail-actions">
          {visibleLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light btn-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      ) : null}
    </section>
  );
}

/////////////////////////////////////
//// PROJECT DETAIL BODY COMPONENT ///
/////////////////////////////////////

// Component ProjectDetailBody: Builds all filled project detail fields and hides empty optional data.
export default function ProjectDetailBody({ project }: ProjectDetailBodyProps) {
  const { projectDetail } = pageContent;
  const plainListVariant: ContentListVariant = 'plain';

  // Block detailSections: Keeps every filled project field renderable before balancing the columns.
  const detailSections: ProjectSection[] = [
    {
      key: 'goal',
      title: projectDetail.sectionLabels.goal,
      items: project.goal,
      listVariant: plainListVariant,
    },
    {
      key: 'overview',
      title: projectDetail.sectionLabels.overview,
      items: project.overview,
      listVariant: plainListVariant,
    },
    {
      key: 'planning',
      title: projectDetail.sectionLabels.planning,
      items: project.planning,
    },
    {
      key: 'evidence',
      title: projectDetail.sectionLabels.evidence,
      items: project.evidence,
    },
    {
      key: 'results',
      title: projectDetail.sectionLabels.results,
      items: project.results,
    },
    {
      key: 'contribution',
      title: projectDetail.sectionLabels.contribution,
      items: project.contribution,
    },
    {
      key: 'teamContext',
      title: projectDetail.sectionLabels.teamContext,
      body: project.teamContext,
    },
    {
      key: 'customTextSection',
      title: project.customTextSection?.title ?? '',
      body: project.customTextSection?.body,
    },
    {
      key: 'customListSection',
      title: project.customListSection?.title ?? '',
      items: project.customListSection?.items,
      listVariant: project.customListSection?.listVariant,
    },
    {
      key: 'documents',
      title: projectDetail.sectionLabels.documents,
      children: project.documents && project.documents.length > 0
        ? <DocumentList documents={project.documents} />
        : undefined,
    },
  ].filter(hasSectionContent);

  const [leftSections, rightSections] = splitSections(detailSections);
  const hasDetailColumns = detailSections.length > 0;

  return (
    <>
      <div className="project-detail-layout">
        <ProjectSummary project={project} />

        {hasDetailColumns ? (
          <div className={`project-detail-content-grid${rightSections.length === 0 ? ' project-detail-content-grid-single' : ''}`}>
            <div className="project-detail-section-stack">
              {leftSections.map((section) => (
                <DetailPanel
                  key={section.key}
                  title={section.title}
                  body={section.body}
                  items={section.items}
                  listVariant={section.listVariant}
                >
                  {section.children}
                </DetailPanel>
              ))}
            </div>

            {rightSections.length > 0 ? (
              <div className="project-detail-section-stack" aria-label={projectDetail.sidebarLabel}>
                {rightSections.map((section) => (
                  <DetailPanel
                    key={section.key}
                    title={section.title}
                    body={section.body}
                    items={section.items}
                    listVariant={section.listVariant}
                  >
                    {section.children}
                  </DetailPanel>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        <DetailTagStrip
          label={projectDetail.sectionLabels.stack}
          tags={project.stack}
          className="project-detail-stack-footer"
        />
      </div>

      <ProjectMedia project={project} />
    </>
  );
}
