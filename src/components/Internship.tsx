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

  return (
    <section id="internship" className="section">
      <Container>
        <div className="mb-4">
          <h1 className="fw-bold mb-2 project-detail-title">{internship.title}</h1>
          <p className="project-detail-summary mb-0" style={{ maxWidth: 840 }}>
            {internship.summary}
          </p>
          <div className="d-flex flex-wrap gap-2 mt-3">
            <TagChip>{internship.role}</TagChip>
            <TagChip>{internship.period}</TagChip>
            <TagChip>{internship.company}</TagChip>
          </div>
          <div className="mt-3 d-flex flex-wrap gap-2">
            <Link href="/" className="btn btn-amber btn-sm">
              {navigation.backHomeLabel}
            </Link>
          </div>
        </div>

        <Row className="g-4">
          <Col lg={7}>
            <DetailPanel title={sectionLabels.overview} body={internship.overview} />

            {internship.sections.map((section) => (
              <DetailPanel
                key={section.title}
                title={section.title}
                body={section.body}
                items={section.items}
              />
            ))}
          </Col>

          <Col lg={5}>
            <DetailPanel title={sectionLabels.context} items={internship.context} />
            <DetailPanel title={sectionLabels.contribution} items={internship.contribution} />
            <DetailPanel title={sectionLabels.approach} items={internship.approach} />
            <DetailPanel title={sectionLabels.learning} items={internship.learning} />
            <DetailPanel title={sectionLabels.documents}>
              <DocumentList documents={internship.documents} />
            </DetailPanel>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
