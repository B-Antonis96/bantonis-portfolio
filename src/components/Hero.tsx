import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { profile } from '@/data/portfolio';

export default function Hero() {
  return (
    <section className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <Row className="align-items-center g-4">
            <Col lg={8}>
              <Badge className="badge-soft fw-semibold">
                {profile.role}
              </Badge>
              <h1 className="display-5 fw-bold mb-3">{profile.name}</h1>
              <p className="fs-5 text-muted-custom mb-4" style={{ maxWidth: 820 }}>
                {profile.tagline}
              </p>

              <div className="d-flex flex-wrap gap-2">
                <Button href="#projects" variant="primary">
                  View projects
                </Button>
                <Button href={profile.linkedin} target="_blank" variant="outline-light">
                  LinkedIn
                </Button>
                <Button href={profile.github} target="_blank" variant="outline-light">
                  GitHub
                </Button>
              </div>

              <div className="mt-4 text-muted-custom">
                <small>{profile.location} • {profile.email}</small>
              </div>
            </Col>

            <Col lg={4}>
              <div className="glass p-4">
                <div className="fw-semibold mb-2">Now</div>
                <ul className="mb-0 text-muted-custom">
                  <li>OpenShift / Kubernetes automation</li>
                  <li>CI/CD pipelines and platform tooling</li>
                  <li>Reliable storage & backup patterns</li>
                </ul>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
