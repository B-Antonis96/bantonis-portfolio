import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TagChip from '@/components/TagChip';
import { internshipCaseStudy } from '@/data/internship';

export default function InternshipCaseStudy() {
  // Keep the page component thin by pulling the whole case-study structure from data.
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
            <Link href="/#experience" className="btn btn-outline-light btn-sm">
              {navigation.backExperienceLabel}
            </Link>
          </div>
        </div>

        <div className="d-flex flex-wrap gap-2 mb-4">
          {internship.focus.map((item) => (
            <TagChip key={item}>{item}</TagChip>
          ))}
        </div>

        <Row className="g-4">
          <Col lg={7}>
            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.overview}</h2>
              <p className="section-copy mb-0">{internship.overview}</p>
            </div>

            {internship.sections.map((section) => (
              <div key={section.title} className="glass p-4 mb-4">
                <h2 className="h5 fw-semibold mb-3 panel-title">{section.title}</h2>
                {section.body ? <p className="section-copy mb-0">{section.body}</p> : null}
                {section.items ? (
                  // Some sections read better as supporting bullet points than as long paragraphs.
                  <ul className={`code-list mb-0${section.body ? ' mt-3' : ''}`}>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </Col>

          <Col lg={5}>
            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.scope}</h2>
              <ul className="code-list mb-0">
                {internship.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.contributions}</h2>
              <ul className="code-list mb-0">
                {internship.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.challenges}</h2>
              <ul className="code-list mb-0">
                {internship.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.learning}</h2>
              <ul className="code-list mb-0">
                {internship.learning.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="glass p-4 mb-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.stack}</h2>
              <div className="d-flex flex-wrap gap-2">
                {internship.stack.map((item) => (
                  <TagChip key={item}>{item}</TagChip>
                ))}
              </div>
            </div>

            <div className="glass p-4">
              <h2 className="h5 fw-semibold mb-3 panel-title">{sectionLabels.highlights}</h2>
              <ul className="code-list mb-0">
                {internship.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
