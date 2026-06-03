import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TagChip from '@/components/TagChip';
import { education, experience, homeContent } from '@/data/portfolio';
import { pageContent } from '@/data/site';

///////////////////////////
//// EXPERIENCE TYPES ///
///////////////////////////

// Type ExperienceProps: Makes the section reusable for homepage previews and the full page.
type ExperienceProps = {
  limit?: number;
  heading?: string;
  subheading?: string;
  headerBelow?: React.ReactNode;
  pageIntro?: boolean;
};

// Type PanelSection: Normalizes work and education details into the same panel format.
type PanelSection = {
  label: string;
  items: string[];
};

////////////////////////////////
//// EXPERIENCE PANEL COMPONENT ///
////////////////////////////////

// Component ExperiencePanel: Shows a labeled list and hides empty sections.
function ExperiencePanel({ section }: { section: PanelSection }) {
  if (section.items.length === 0) {
    return null;
  }

  return (
    <div className="portfolio-inner-panel h-100">
      <h4 className="portfolio-panel-title panel-title">{section.label}</h4>
      <ul className="code-list mb-0">
        {section.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

///////////////////////////////
//// STACK STRIP COMPONENT ///
///////////////////////////////

// Component StackStrip: Renders optional technologies as a chip strip under a card.
function StackStrip({
  label,
  technologies,
}: {
  label: string;
  technologies?: string[];
}) {
  if (!technologies || technologies.length === 0) {
    return null;
  }

  return (
    <div className="portfolio-stack-strip">
      <span className="portfolio-stack-label">{label}</span>
      <div className="portfolio-stack-tags">
        {technologies.map((technology) => (
          <TagChip key={technology} className="portfolio-stack-chip">
            {technology}
          </TagChip>
        ))}
      </div>
    </div>
  );
}

////////////////////////////
//// EXPERIENCE COMPONENT ///
////////////////////////////

// Component Experience: Builds work experience and optional education into portfolio cards.
export default function Experience({
  limit,
  heading = homeContent.experience.heading,
  subheading = homeContent.experience.description,
  headerBelow,
  pageIntro = false,
}: ExperienceProps) {
  // Block visibleItems: Limits the list for previews or shows everything on the detail page.
  const visibleItems = limit ? experience.slice(0, limit) : experience;
  const { experience: experienceContent } = pageContent;

  // Block showEducation: Education appears only on the full experience page.
  const showEducation = !limit && education.length > 0;

  return (
    <section id="experience" className={pageIntro ? 'section section-with-back-link' : 'section'}>
      <Container>
        <div className="section-head-wrap portfolio-header">
          <Row className="align-items-end g-3 mb-4">
            <Col lg={9}>
              {headerBelow ? <div className="mb-3">{headerBelow}</div> : null}
              <p className="portfolio-eyebrow mb-2">{experienceContent.eyebrow}</p>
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

        <div className="portfolio-list">
          {visibleItems.map((item) => (
            <article key={item.slug} className="portfolio-list-item">
              <div className="glass portfolio-card">
                <div className="portfolio-command-bar">
                  <p className="portfolio-command mb-0">
                    {experienceContent.cardCommandTemplate.replace('{slug}', item.slug)}
                  </p>
                </div>

                <div className="portfolio-card-body">
                  <div className="portfolio-card-top">
                    <div>
                      <p className="portfolio-kicker mb-1">{item.company}</p>
                      <h3 className="portfolio-title">{item.title}</h3>
                    </div>
                    <div className="portfolio-meta-cluster">
                      <TagChip>{item.period}</TagChip>
                      {item.employmentType ? <TagChip>{item.employmentType}</TagChip> : null}
                      {item.location ? <TagChip>{item.location}</TagChip> : null}
                    </div>
                  </div>

                  <p className="section-copy portfolio-summary">{item.summary}</p>

                  <Row className="g-3">
                    {item.sections.map((section) => (
                      <Col key={section.label} lg={6}>
                        <ExperiencePanel section={section} />
                      </Col>
                    ))}
                  </Row>

                  <StackStrip
                    label={experienceContent.sectionLabels.stack}
                    technologies={item.technologies}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {showEducation ? (
          <div className="section-head-wrap portfolio-header mt-5">
            <Row className="align-items-end g-3 mb-4">
              <Col lg={9}>
                <p className="portfolio-eyebrow mb-2">{experienceContent.eyebrow}</p>
                <h2 className="fw-bold mb-1">{experienceContent.educationHeading}</h2>
                <p className="section-copy section-copy-compact mb-0">
                  {experienceContent.educationSubheading}
                </p>
              </Col>
            </Row>
          </div>
        ) : null}

        {showEducation ? (
          <div className="portfolio-list">
            {education.map((item) => (
              <article key={item.slug} className="portfolio-list-item">
                <div className="glass portfolio-card">
                  <div className="portfolio-command-bar">
                    <p className="portfolio-command mb-0">
                      {experienceContent.educationCommandTemplate.replace('{slug}', item.slug)}
                    </p>
                  </div>

                  <div className="portfolio-card-body">
                    <div className="portfolio-card-top">
                      <div>
                        <p className="portfolio-kicker mb-1">{item.institution}</p>
                        <h3 className="portfolio-title">{item.programme}</h3>
                      </div>
                      <div className="portfolio-meta-cluster">
                        <TagChip>{item.period}</TagChip>
                      </div>
                    </div>

                    <Row className="g-3">
                      <Col lg={6}>
                        <ExperiencePanel
                          section={{
                            label: experienceContent.sectionLabels.focus,
                            items: [item.focus],
                          }}
                        />
                      </Col>

                      <Col lg={6}>
                        <ExperiencePanel
                          section={{
                            label: experienceContent.sectionLabels.competencies,
                            items: item.competencies,
                          }}
                        />
                      </Col>
                    </Row>

                    <StackStrip
                      label={experienceContent.sectionLabels.stack}
                      technologies={item.technologies}
                    />

                    {item.evidence ? (
                      <div className="project-card-actions">
                        <a
                          href={item.evidence.href}
                          className="btn btn-primary btn-sm"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.evidence.label}
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
