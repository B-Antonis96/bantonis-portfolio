import Image from 'next/image';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import TagChip from '@/components/TagChip';
import { homeContent, profile } from '@/data/portfolio';

export default function Hero() {
  const { hero } = homeContent;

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
                      alt={`${profile.name} ${hero.avatarAltSuffix}`}
                      width={220}
                      height={220}
                      priority
                      style={{ objectFit: 'cover' }}
                    />
                  </div>

                  <div className="mt-3">
                    <TagChip className="fw-semibold">{profile.role}</TagChip>
                  </div>
                </Col>

                {/* Text */}
                <Col>
                  <h1 className="display-5 fw-bold mb-3">
                    {profile.name}
                  </h1>

                  <p
                    className="hero-summary mb-4"
                    style={{ maxWidth: 760 }}
                  >
                    {profile.tagline}
                  </p>

                  <div className="d-flex flex-wrap gap-2">
                    <Button href="#projects" variant="primary">
                      {hero.primaryCtaLabel}
                    </Button>
                    <Button
                      href={profile.linkedin || undefined}
                      target={profile.linkedin ? '_blank' : undefined}
                      rel={profile.linkedin ? 'noopener noreferrer' : undefined}
                      variant="outline-light"
                    >
                      {hero.linkedinLabel}
                    </Button>
                    {profile.github ? (
                      <Button
                        href={profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outline-light"
                      >
                        {hero.githubLabel}
                      </Button>
                    ) : null}
                  </div>

                  <div className="hero-meta mt-4">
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
