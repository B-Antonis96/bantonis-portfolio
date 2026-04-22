import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TagChip from '@/components/TagChip';
import { skills } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <Row className="g-4">
            <Col lg={6}>
              <h2 className="fw-bold mb-2 terminal-title">About</h2>
              <p className="section-copy mb-3">
                I’m a DevOps-oriented student and builder who enjoys turning infrastructure and delivery work
                into clear, repeatable systems. I focus on reliability, automation, and clarity, with a strong
                interest in platform engineering, observability, and operational safety.
              </p>
              <p className="section-copy section-copy-compact mb-0">
                Most of my work revolves around Linux, CI/CD, Kubernetes, scripting, and documentation that
                helps teams move faster with less friction. I prefer practical solutions, clean structure, and
                systems that are easy to understand and maintain.
              </p>
              <div className="mt-4">
                <a
                  href="/Bryan-Antonis-CV.md"
                  download="Bryan-Antonis-CV.md"
                  className="btn btn-amber btn-sm"
                >
                  Download CV
                </a>
              </div>
            </Col>
            <Col lg={6}>
              <h3 className="h5 fw-semibold mb-3 panel-title">Skills</h3>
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
