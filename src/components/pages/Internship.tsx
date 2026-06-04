import Container from 'react-bootstrap/Container';

import DetailPanel from '@/components/DetailPanel';
import DocumentList from '@/components/DocumentList';
import PageHeader from '@/components/PageHeader';
import TagChip from '@/components/TagChip';
import { internshipCaseStudy } from '@/data/internship';
import type { ContentListVariant } from '@/types/content';

///////////////////////////
//// INTERNSHIP TYPES ///
///////////////////////////

// Type InternshipPanel: Normalizes internship detail content for both detail columns.
type InternshipPanel = {
  title: string;
  body?: string;
  items?: string[];
  listVariant?: ContentListVariant;
};

////////////////////////////
//// INTERNSHIP COMPONENT ///
////////////////////////////

// Component Internship: Builds the full internship case from overview, documents, and detail panels.
export default function Internship() {
  // Block internshipData: Keeps the central case study easy to reference in the render function.
  const internship = internshipCaseStudy;
  const { navigation, sectionLabels } = internship;

  // Block splitSections: Places the first two content sections at the top left of the detail grid.
  const [assignmentSection, resultsSection] = internship.sections;

  // Block leftPanels: Bundles assignment, results, and approach for the left column.
  const leftPanels: InternshipPanel[] = [
    {
      title: assignmentSection.title,
      body: assignmentSection.body,
      items: assignmentSection.items,
      listVariant: 'plain',
    },
    {
      title: resultsSection.title,
      body: resultsSection.body,
      items: resultsSection.items,
    },
    {
      title: sectionLabels.approach,
      items: internship.approach,
    },
  ];

  // Block rightPanels: Bundles context, contribution, and reflection for the right column.
  const rightPanels: InternshipPanel[] = [
    {
      title: sectionLabels.context,
      items: internship.context,
      listVariant: 'plain',
    },
    {
      title: sectionLabels.contribution,
      items: internship.contribution,
    },
    {
      title: sectionLabels.learning,
      items: internship.learning,
      listVariant: 'plain',
    },
  ];

  return (
    <section id="internship" className="section section-with-back-link">
      <PageHeader
        title={internship.title}
        backHref="/"
        backLabel={navigation.backHomeLabel}
      />

      <Container>
        <div className="glass portfolio-card internship-case-card">
          <div className="portfolio-card-body">
            <section className="internship-overview-card">
              <div className="portfolio-card-intro">
                <div className="portfolio-card-intro-copy">
                  <div>
                    <p className="portfolio-kicker mb-1">{internship.focusKicker}</p>
                    <h2 className="portfolio-title">{sectionLabels.overview}</h2>
                  </div>
                </div>
                <div className="portfolio-meta-cluster internship-focus-strip">
                  {internship.focus.map((focusItem) => (
                    <TagChip key={focusItem}>{focusItem}</TagChip>
                  ))}
                </div>
              </div>
            </section>

            <div className="internship-detail-grid">
              <div className="internship-detail-column">
                {leftPanels.map((panel) => (
                  <DetailPanel
                    key={panel.title}
                    title={panel.title}
                    body={panel.body}
                    items={panel.items}
                    listVariant={panel.listVariant}
                  />
                ))}
              </div>
              <div className="internship-detail-column">
                {rightPanels.map((panel) => (
                  <DetailPanel
                    key={panel.title}
                    title={panel.title}
                    items={panel.items}
                    listVariant={panel.listVariant}
                  />
                ))}
              </div>
            </div>

            <DetailPanel
              title={sectionLabels.documents}
              className="internship-documents-panel"
            >
              <DocumentList documents={internship.documents} />
            </DetailPanel>
          </div>
        </div>
      </Container>
    </section>
  );
}
