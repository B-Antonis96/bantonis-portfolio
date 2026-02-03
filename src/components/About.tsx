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
              <h2 className="fw-bold mb-2">About</h2>
              <p className="text-muted-custom mb-0">
                Write a short story here: what you build, what you value (reliability, automation, clarity),
                and what kind of role you’re aiming for.
              </p>
            </Col>
            <Col lg={6}>
              <h3 className="h5 fw-semibold mb-3">Skills</h3>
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
