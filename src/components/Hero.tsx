import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

import { homeContent, profile } from '@/data/portfolio';

export default function Hero() {
  const { hero } = homeContent;

  return (
    <section className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <div style={{ maxWidth: 860 }}>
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
        </div>
      </Container>
    </section>
  );
}
