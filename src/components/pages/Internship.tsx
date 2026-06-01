import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import DetailPanel from '@/components/DetailPanel';
import DocumentList from '@/components/DocumentList';
import TagChip from '@/components/TagChip';
import { internshipCaseStudy } from '@/data/internship';

export default function Internship() {
  const internship = internshipCaseStudy;
  const { navigation, sectionLabels } = internship;
  const focusCards = [
    {
      label: internship.focusCardLabels.role,
      value: internship.role,
    },
    {
      label: internship.focusCardLabels.period,
      value: internship.period,
    },
    {
      label: internship.focusCardLabels.organization,
      value: internship.company,
    },
  ];

  return (
    <section id="internship" className="section">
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

        <Row className="g-3 mb-4">
          {focusCards.map((card, index) => (
            <Col key={card.label} md={4}>
              <div className="glass portfolio-focus-card h-100">
                <span className="portfolio-focus-index">{String(index + 1).padStart(2, '0')}</span>
                <h2 className="portfolio-focus-title">{card.label}</h2>
                <p className="portfolio-focus-copy mb-0">{card.value}</p>
              </div>
            </Col>
          ))}
        </Row>

        <div className="glass portfolio-card mb-4">
          <div className="portfolio-command-bar">
            <p className="portfolio-command mb-0">{internship.commands.overview}</p>
          </div>
          <div className="portfolio-card-body">
            <div className="portfolio-card-top">
              <div>
                <p className="portfolio-kicker mb-1">{internship.focusKicker}</p>
                <h2 className="portfolio-title">{sectionLabels.overview}</h2>
              </div>
              <div className="portfolio-meta-cluster">
                {internship.focus.map((focusItem) => (
                  <TagChip key={focusItem}>{focusItem}</TagChip>
                ))}
              </div>
            </div>
            <p className="section-copy portfolio-summary mb-0">{internship.overview}</p>
          </div>
        </div>

        <Row className="g-4">
          <Col lg={7}>
            {internship.sections.map((section) => (
              <DetailPanel
                key={section.title}
                title={section.title}
                command={section.command}
                body={section.body}
                items={section.items}
              />
            ))}
          </Col>

          <Col lg={5}>
            <DetailPanel
              title={sectionLabels.context}
              command={internship.commands.context}
              items={internship.context}
            />
            <DetailPanel
              title={sectionLabels.contribution}
              command={internship.commands.contribution}
              items={internship.contribution}
            />
            <DetailPanel
              title={sectionLabels.approach}
              command={internship.commands.approach}
              items={internship.approach}
            />
            <DetailPanel
              title={sectionLabels.learning}
              command={internship.commands.learning}
              items={internship.learning}
            />
            <DetailPanel title={sectionLabels.documents} command={internship.commands.documents}>
              <DocumentList documents={internship.documents} />
            </DetailPanel>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
