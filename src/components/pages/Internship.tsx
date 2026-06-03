import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import DetailPanel from '@/components/DetailPanel';
import DocumentList from '@/components/DocumentList';
import TagChip from '@/components/TagChip';
import { internshipCaseStudy } from '@/data/internship';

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
  const leftPanels = [
    {
      title: assignmentSection.title,
      command: assignmentSection.command,
      body: assignmentSection.body,
      items: assignmentSection.items,
    },
    {
      title: resultsSection.title,
      command: resultsSection.command,
      body: resultsSection.body,
      items: resultsSection.items,
    },
    {
      title: sectionLabels.approach,
      command: internship.commands.approach,
      items: internship.approach,
    },
  ];

  // Block rightPanels: Bundles context, contribution, and reflection for the right column.
  const rightPanels = [
    {
      title: sectionLabels.context,
      command: internship.commands.context,
      items: internship.context,
    },
    {
      title: sectionLabels.contribution,
      command: internship.commands.contribution,
      items: internship.contribution,
    },
    {
      title: sectionLabels.learning,
      command: internship.commands.learning,
      items: internship.learning,
    },
  ];

  return (
    <section id="internship" className="section section-with-back-link">
      <Container>
        <div className="section-head-wrap portfolio-header">
          <Row className="align-items-end g-3 mb-4">
            <Col lg={9}>
              <Link href="/" className="page-back-link mb-3">
                {navigation.backHomeLabel}
              </Link>
              <p className="portfolio-eyebrow mb-2">{internship.eyebrow}</p>
              <h1 className="fw-bold mb-2 project-detail-title">{internship.title}</h1>
              <p className="project-detail-summary detail-summary-max mb-0">
                {internship.summary}
              </p>
            </Col>
          </Row>
        </div>
        <div>
          <DetailPanel
            title={sectionLabels.documents}
            command={internship.commands.documents}
            className="internship-documents-panel"
          >
            <DocumentList documents={internship.documents} />
          </DetailPanel>
        </div>
        <div className="glass portfolio-card internship-overview-card mb-4">
          <div className="portfolio-command-bar">
            <p className="portfolio-command mb-0">{internship.commands.overview}</p>
          </div>
          <div className="portfolio-card-body">
            <div className="portfolio-card-top">
              <div>
                <p className="portfolio-kicker mb-1">{internship.focusKicker}</p>
                <h2 className="portfolio-title">{sectionLabels.overview}</h2>
              </div>
              <div className="portfolio-meta-cluster internship-focus-strip">
                {internship.focus.map((focusItem) => (
                  <TagChip key={focusItem}>{focusItem}</TagChip>
                ))}
              </div>
            </div>
            <p className="section-copy portfolio-summary mb-0">{internship.overview}</p>
          </div>
        </div>

        <div className="internship-detail-grid">
          <div className="internship-detail-column">
            {leftPanels.map((panel) => (
              <DetailPanel
                key={panel.title}
                title={panel.title}
                command={panel.command}
                body={panel.body}
                items={panel.items}
              />
            ))}
          </div>
          <div className="internship-detail-column">
            {rightPanels.map((panel) => (
              <DetailPanel
                key={panel.title}
                title={panel.title}
                command={panel.command}
                items={panel.items}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
