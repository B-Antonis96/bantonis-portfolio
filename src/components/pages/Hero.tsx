import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { homeContent, profile } from '@/data/portfolio';

export default function Hero() {
  const { hero } = homeContent;

  return (
    <section className="section hero-terminal-stage">
      <Container>
        <div className="glass p-4 p-md-5">
          <Row className="g-4 align-items-center">
            <Col lg={7} xl={8}>
              <div className="content-max-hero">
                <p className="project-meta mb-3">{hero.eyebrow}</p>
                <h1 className="display-5 fw-bold mb-3">{profile.name}</h1>
                <p className="hero-summary mb-3">{hero.title}</p>
                <p className="section-copy mb-4">{hero.purpose}</p>

                <div className="d-flex flex-wrap gap-2">
                  <Link href="/projects" className="btn btn-primary">
                    {hero.primaryCtaLabel}
                  </Link>
                  <Link href="/internship" className="btn btn-outline-light">
                    {hero.secondaryCtaLabel}
                  </Link>
                  <Button href="#about" variant="outline-light">
                    {hero.aboutCtaLabel}
                  </Button>
                </div>
              </div>
            </Col>

            <Col lg={5} xl={4} className="d-flex justify-content-center justify-content-lg-end">
              <div className="hero-avatar-frame">
                <Image
                  src="/avatar.png"
                  alt={`${profile.name} profile photo`}
                  width={320}
                  height={320}
                  priority
                  className="hero-avatar-image"
                />
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
