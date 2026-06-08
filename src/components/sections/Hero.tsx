import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { homeContent, profile } from '@/data/portfolio';

////////////////////////
//// HERO COMPONENT ////
////////////////////////

// Component Hero: Shows the first viewport with profile name, calls to action, and portrait.
export default function Hero() {
  // Block heroContent: Reads all hero text and image metadata from the portfolio data.
  const { hero } = homeContent;

  return (
    <section className="section hero-terminal-stage">
      <Container>
        <div className="glass hero-card p-4 p-md-5">
          <Row className="g-4 align-items-center">
            <Col lg={7} xl={8}>
              <div className="content-max-hero">
                <p className="portfolio-eyebrow mb-3">{hero.eyebrow}</p>
                <h1 className="display-5 fw-bold mb-3">{profile.name}</h1>
                <p className="hero-summary mb-3">{hero.title}</p>
                <p className="section-copy mb-4">{hero.purpose}</p>

                <div className="d-flex flex-wrap gap-2">
                  <Link href={hero.primaryCtaHref} className="btn btn-primary">
                    {hero.primaryCtaLabel}
                  </Link>
                  <Link href={hero.secondaryCtaHref} className="btn btn-outline-light">
                    {hero.secondaryCtaLabel}
                  </Link>
                </div>
              </div>
            </Col>

            <Col lg={5} xl={4} className="d-flex justify-content-center justify-content-lg-end">
              <div className="hero-avatar-frame">
                <Image
                  src={hero.image.src}
                  alt={`${profile.name} ${hero.photoAltSuffix}`}
                  width={hero.image.width}
                  height={hero.image.height}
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
