import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TagChip from '@/components/TagChip';
import { homeContent, skills } from '@/data/portfolio';

export default function About() {
  const { about } = homeContent;

  return (
    <section id="about" className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <Row className="g-4">
            <Col lg={6}>
              <h2 className="fw-bold mb-2 terminal-title">{about.heading}</h2>
              <p className="section-copy mb-3">
                {about.paragraphs[0]}
              </p>
              <p className="section-copy section-copy-compact mb-0">
                {about.paragraphs[1]}
              </p>
              <div className="mt-4">
                <a
                  href={about.cvHref}
                  download={about.cvDownloadName}
                  className="btn btn-amber btn-sm"
                >
                  {about.downloadCvLabel}
                </a>
              </div>
            </Col>
            <Col lg={6}>
              <h3 className="h5 fw-semibold mb-3 panel-title">{about.skillsHeading}</h3>
              <div className="d-flex flex-wrap gap-2">
                {skills.map(s => (
                  <TagChip key={s}>{s}</TagChip>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
