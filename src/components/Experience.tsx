import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TagChip from '@/components/TagChip';
import { experience, homeContent } from '@/data/portfolio';

type ExperienceProps = {
  limit?: number;
  heading?: string;
  subheading?: string;
  headerBelow?: React.ReactNode;
  pageIntro?: boolean;
};

export default function Experience({
  limit,
  heading = homeContent.experience.heading,
  subheading = homeContent.experience.description,
  headerBelow,
  pageIntro = false,
}: ExperienceProps) {
  const visibleItems = limit ? experience.slice(0, limit) : experience;

  return (
    <section id="experience" className="section">
      <Container>
        <div className="section-head-wrap">
          <Row className="align-items-end g-3 mb-3">
            <Col md={8}>
              <h2 className={pageIntro ? 'fw-bold mb-2 project-detail-title' : 'fw-bold mb-1'}>
                {heading}
              </h2>
              <p
                className={pageIntro ? 'project-detail-summary mb-0' : 'section-copy section-copy-compact mb-0'}
                style={pageIntro ? { maxWidth: 840 } : undefined}
              >
                {subheading}
              </p>
              {headerBelow ? <div className="mt-3">{headerBelow}</div> : null}
            </Col>
          </Row>
        </div>

        <div className="d-grid gap-3">
          {visibleItems.map((item) => (
            <div key={item.slug} className="glass p-4">
              <div className="d-flex flex-wrap gap-2 mb-3">
                <TagChip>{item.title}</TagChip>
                <TagChip>{item.period}</TagChip>
                <TagChip>{item.company}</TagChip>
                {item.employmentType ? <TagChip>{item.employmentType}</TagChip> : null}
              </div>

              <p className="section-copy mb-3">{item.summary}</p>

              <Row className="g-4">
                <Col lg={6}>
                  <h3 className="h5 fw-semibold mb-3 panel-title">Achievements</h3>
                  <ul className="code-list mb-0">
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </Col>

                <Col lg={6}>
                  <h3 className="h5 fw-semibold mb-3 panel-title">Deliveries</h3>
                  <ul className="code-list mb-0">
                    {item.deliveries.map((delivery) => (
                      <li key={delivery}>{delivery}</li>
                    ))}
                  </ul>
                </Col>
              </Row>

              {item.technologies && item.technologies.length > 0 ? (
                <div className="d-flex flex-wrap gap-2 mt-4">
                  {item.technologies.map((technology) => (
                    <TagChip key={technology}>{technology}</TagChip>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
