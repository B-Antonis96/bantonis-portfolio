import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import { skills } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <Row className="g-4">
            <Col lg={6}>
              <h2 className="fw-bold mb-2 terminal-title">About</h2>
              <p className="section-copy mb-0">
                I focus on reliability, automation, and clarity. I enjoy building platforms that are
                observable by default, safe to change, and easy to operate. I’m aiming for a DevOps / Platform
                role where I can improve delivery speed and system resilience.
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
                  <Badge key={s} className="badge-soft">{s}</Badge>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
