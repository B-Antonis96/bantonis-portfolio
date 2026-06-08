import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import PageHeader from '@/components/layout/PageHeader';
import CodeList from '@/components/ui/CodeList';
import PortfolioActionRow from '@/components/ui/PortfolioActionRow';
import PortfolioCard from '@/components/ui/PortfolioCard';
import StackStrip from '@/components/ui/StackStrip';
import TagChip from '@/components/ui/TagChip';
import { education, experience, homeContent } from '@/data/portfolio';
import { pageContent } from '@/data/site';
import type { ContentListVariant } from '@/types/content';

///////////////////////////
//// EXPERIENCE TYPES ///
///////////////////////////

// Type ExperienceProps: Makes the section reusable for homepage previews and the full page.
type ExperienceProps = {
  limit?: number;
  heading?: string;
  backHref?: string;
  backLabel?: string;
  pageIntro?: boolean;
};

// Type PanelSection: Normalizes work and education details into the same panel format.
type PanelSection = {
  label: string;
  items: string[];
  listVariant?: ContentListVariant;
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
      <CodeList items={section.items} variant={section.listVariant} className="mb-0" />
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
  backHref,
  backLabel,
  pageIntro = false,
}: ExperienceProps) {
  // Block visibleItems: Limits the list for previews or shows everything on the detail page.
  const visibleItems = limit ? experience.slice(0, limit) : experience;
  const { experience: experienceContent } = pageContent;

  // Block showEducation: Education appears only on the full experience page.
  const showEducation = !limit && education.length > 0;

  return (
    <section id="experience" className={pageIntro ? 'section section-with-back-link' : 'section'}>
      {pageIntro ? (
        <PageHeader title={heading} backHref={backHref} backLabel={backLabel} />
      ) : (
        <Container>
          <div className="section-head-wrap portfolio-header">
            <Row className="align-items-end g-3 mb-4">
              <Col lg={9}>
                <h2 className="fw-bold mb-1">{heading}</h2>
              </Col>
            </Row>
          </div>
        </Container>
      )}

      <Container>
        <div className="portfolio-list">
          {visibleItems.map((item) => (
            <article key={item.slug} className="portfolio-list-item">
              <PortfolioCard>
                <div className="portfolio-card-intro">
                  <div className="portfolio-card-intro-copy">
                    <div>
                      <p className="portfolio-kicker mb-1">{item.company}</p>
                      <h3 className="portfolio-title">{item.title}</h3>
                    </div>
                  </div>
                  <div className="portfolio-meta-cluster">
                    <TagChip>{item.period}</TagChip>
                    {item.employmentType ? <TagChip>{item.employmentType}</TagChip> : null}
                    {item.location ? <TagChip>{item.location}</TagChip> : null}
                  </div>
                </div>

                <Row className="g-3">
                  {item.sections.map((section) => (
                    <Col key={section.label} lg={6}>
                      <ExperiencePanel section={section} />
                    </Col>
                  ))}
                </Row>

                <StackStrip
                  label={experienceContent.sectionLabels.stack}
                  tags={item.technologies}
                />
              </PortfolioCard>
            </article>
          ))}
        </div>

        {showEducation ? (
          <div className="section-head-wrap portfolio-header mt-5">
            <Row className="align-items-end g-3 mb-4">
              <Col lg={9}>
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
                <PortfolioCard>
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
                          listVariant: 'plain',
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
                    tags={item.technologies}
                  />

                  {item.evidence ? (
                    <PortfolioActionRow>
                      <a
                        href={item.evidence.href}
                        className="btn btn-primary btn-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.evidence.label}
                      </a>
                    </PortfolioActionRow>
                  ) : null}
                </PortfolioCard>
              </article>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
