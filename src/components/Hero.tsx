import Image from 'next/image';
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
            <Col>
              <Row className="g-4 align-items-center">
                {/* Avatar */}
                <Col
                  xs={12}
                  md="auto"
                  className="text-center text-md-start"
                >
                  <div
                    className="glass avatar-ring d-inline-flex align-items-center justify-content-center"
                    style={{
                      width: 220,
                      height: 220,
                      borderRadius: '50%',
                      overflow: 'hidden',
                    }}
                  >
                    <Image
                      src="/avatar.png"
                      alt={`${profile.name} avatar`}
                      width={220}
                      height={220}
                      priority
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div className="mt-3">
                    <Badge className="badge-soft fw-semibold">
                      {profile.role}
                    </Badge>
                  </div>
                </Col>

                {/* Text */}
                <Col>
                  <h1 className="display-5 fw-bold mb-3">
                    {profile.name}
                  </h1>

                  <p
                    className="fs-5 text-muted-custom mb-4"
                    style={{ maxWidth: 760 }}
                  >
                    {profile.tagline}
                  </p>

                  <div className="d-flex flex-wrap gap-2">
                    <Button href="#projects" variant="primary">
                      View projects
                    </Button>
                    <Button
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-light"
                    >
                      LinkedIn
                    </Button>
                    <Button
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-light"
                    >
                      GitHub
                    </Button>
                  </div>

                  <div className="mt-4 text-muted-custom">
                    <small>
                      {profile.location} • {profile.email}
                    </small>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
