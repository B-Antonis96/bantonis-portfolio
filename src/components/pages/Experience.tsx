import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TagChip from '@/components/TagChip';
import { experience, homeContent } from '@/data/portfolio';

const focusAreas = [
  {
    label: 'Software Development',
    description: 'Structured solutions, maintainable implementation, and bachelor-level engineering practice.',
  },
  {
    label: 'DevOps Engineering',
    description: 'Automation, observability, repeatable infrastructure, and operational reliability.',
  },
  {
    label: 'Delivery & Documentation',
    description: 'Clear handover material, validation steps, and evidence-focused technical communication.',
  },
];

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
        <div className="section-head-wrap experience-header">
          <Row className="align-items-end g-3 mb-4">
            <Col lg={9}>
              {headerBelow ? <div className="mb-3">{headerBelow}</div> : null}
              <p className="experience-eyebrow mb-2">Professional profile</p>
              <h2 className={pageIntro ? 'fw-bold mb-2 project-detail-title' : 'fw-bold mb-1'}>
                {heading}
              </h2>
              <p
                className={pageIntro
                  ? 'project-detail-summary detail-summary-max mb-0'
                  : 'section-copy section-copy-compact mb-0'}
              >
                {subheading}
              </p>
            </Col>
          </Row>
        </div>

        <Row className="g-3 mb-4">
          {focusAreas.map((area, index) => (
            <Col key={area.label} md={4}>
              <div className="glass experience-focus-card h-100">
                <span className="experience-focus-index">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="experience-focus-title">{area.label}</h3>
                <p className="experience-focus-copy mb-0">{area.description}</p>
              </div>
            </Col>
          ))}
        </Row>

        <div className="experience-timeline">
          {visibleItems.map((item, index) => (
            <article key={item.slug} className="experience-timeline-item">
              <div className="experience-timeline-marker" aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="glass experience-card">
                <div className="experience-command-bar">
                  <div className="experience-window-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <p className="experience-command mb-0">
                    bryan@portfolio:~/experience$ list --roles
                  </p>
                </div>

                <div className="experience-card-body">
                  <div className="experience-card-top">
                    <div>
                      <p className="experience-role-label mb-1">{item.company}</p>
                      <h3 className="experience-role-title">{item.title}</h3>
                    </div>
                    <div className="experience-meta-cluster">
                      <TagChip>{item.period}</TagChip>
                      {item.employmentType ? <TagChip>{item.employmentType}</TagChip> : null}
                      {item.location ? <TagChip>{item.location}</TagChip> : null}
                    </div>
                  </div>

                  <p className="section-copy experience-summary">{item.summary}</p>

                  <Row className="g-3">
                    <Col lg={6}>
                      <div className="experience-inner-panel h-100">
                        <h4 className="experience-panel-title">Achievements</h4>
                        <ul className="code-list mb-0">
                          {item.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    </Col>

                    <Col lg={6}>
                      <div className="experience-inner-panel h-100">
                        <h4 className="experience-panel-title">Deliveries</h4>
                        <ul className="code-list mb-0">
                          {item.deliveries.map((delivery) => (
                            <li key={delivery}>{delivery}</li>
                          ))}
                        </ul>
                      </div>
                    </Col>
                  </Row>

                  {item.technologies && item.technologies.length > 0 ? (
                    <div className="experience-stack-strip">
                      <span className="experience-stack-label">Stack</span>
                      <div className="experience-stack-tags">
                        {item.technologies.map((technology) => (
                          <TagChip key={technology} className="experience-stack-chip">
                            {technology}
                          </TagChip>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
