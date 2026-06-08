import Container from 'react-bootstrap/Container';

import PageHeader from '@/components/layout/PageHeader';
import DetailPanel from '@/components/ui/DetailPanel';
import DocumentList from '@/components/ui/DocumentList';
import PortfolioCard from '@/components/ui/PortfolioCard';
import TagChip from '@/components/ui/TagChip';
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

  // Block detailPanels: Keeps the page intentionally short; deeper details belong in the documents.
  const detailPanels: InternshipPanel[] = [
    {
      title: sectionLabels.contribution,
      items: internship.contribution,
    },
    {
      title: sectionLabels.context,
      items: internship.context,
      listVariant: 'plain',
    }
  ];

  return (
    <section id="internship" className="section section-with-back-link">
      <PageHeader
        title={internship.title}
        backHref="/"
        backLabel={navigation.backHomeLabel}
      />

      <Container>
        <PortfolioCard className="internship-case-card">
          <section className="internship-overview-card">
            <div className="portfolio-card-intro">
              <div className="portfolio-card-intro-copy">
                <div>
                  <p className="portfolio-kicker mb-1">{internship.focusKicker}</p>
                  <h2 className="portfolio-title">{sectionLabels.overview}</h2>
                </div>
                <p className="section-copy portfolio-summary">{internship.summary}</p>
                <dl className="project-card-facts internship-overview-facts">
                  <div>
                    <dt>Company</dt>
                    <dd>{internship.company}</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>{internship.role}</dd>
                  </div>
                  <div>
                    <dt>Period</dt>
                    <dd>{internship.period}</dd>
                  </div>
                </dl>
              </div>
              <div className="portfolio-meta-cluster internship-focus-strip">
                {internship.focus.map((focusItem) => (
                  <TagChip key={focusItem}>{focusItem}</TagChip>
                ))}
              </div>
            </div>
          </section>

          <div className="internship-detail-grid">
            {detailPanels.map((panel) => (
              <DetailPanel
                key={panel.title}
                title={panel.title}
                body={panel.body}
                items={panel.items}
                listVariant={panel.listVariant}
              />
            ))}
          </div>

          <DetailPanel
            title={sectionLabels.documents}
            className="internship-documents-panel"
          >
            <DocumentList documents={internship.documents} />
          </DetailPanel>
        </PortfolioCard>
      </Container>
    </section>
  );
}
