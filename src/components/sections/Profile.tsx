import Image from 'next/image';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TerminalReveal from '@/components/profile/terminal-reveal/TerminalReveal';
import TagChip from '@/components/ui/TagChip';
import { profileTerminalContent } from '@/data/aboutTerminal';
import {
  aboutContacts,
  aboutSocials,
  homeContent,
  profile as personalProfile,
  skillGroups,
} from '@/data/portfolio';

///////////////////////
//// PROFILE COMPONENT ///
///////////////////////

// Component Profile: Shows the terminal-gated profile block with trajectory, contact details, and skills.
export default function Profile() {
  // Block profileContent: Reads all profile copy and image metadata from the central portfolio data.
  const { profile } = homeContent;

  return (
    <TerminalReveal
      {...profileTerminalContent}
      documentDataAttribute="profile-terminal"
      updateHashOnReveal
    >
      <Container>
        <div className="glass about-card profile-card p-4 p-md-5">
          <Row className="g-4">
            <Col lg={4}>
              <aside className="profile-sidebar">
                <div
                  className="glass about-avatar-frame d-inline-flex align-items-center justify-content-center"
                >
                  <Image
                    src={profile.image.src}
                    alt={`${personalProfile.name} ${profile.photoAltSuffix}`}
                    width={profile.image.width}
                    height={profile.image.height}
                    className="about-avatar-image"
                  />
                </div>

                <div className="profile-sidebar-panel">
                  <h3 className="h5 fw-semibold mb-3 panel-title">{profile.contactHeading}</h3>
                  <div className="d-grid gap-2">
                    {aboutContacts.map((item) => (
                      <div key={item.label} className="profile-meta-item">
                        <div className="fw-semibold">{item.label}</div>
                        {item.href ? (
                          <a href={item.href}>{item.value}</a>
                        ) : (
                          <div>{item.value}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="profile-sidebar-panel">
                  <h3 className="h5 fw-semibold mb-3 panel-title">{profile.socialsHeading}</h3>
                  <div className="d-flex flex-wrap gap-2">
                    {aboutSocials.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-light btn-sm"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </aside>
            </Col>

            <Col lg={8}>
              <h2 className="fw-bold mb-2 terminal-title">{profile.heading}</h2>
              <p className="section-copy mb-3">{profile.intro}</p>
              {profile.paragraphs.map((paragraph) => (
                <p key={paragraph} className="section-copy section-copy-compact mb-3">
                  {paragraph}
                </p>
              ))}

              <section className="profile-trajectory">
                <div className="profile-section-heading">
                  <h3 className="h5 fw-semibold mb-0 panel-title">{profile.trajectoryHeading}</h3>
                  <Link href="/experience/" className="btn btn-outline-light btn-sm">
                    {profile.fullExperienceLabel}
                  </Link>
                </div>

                <div className="profile-timeline">
                  {profile.trajectory.map((item) => (
                    <article key={`${item.period}-${item.title}`} className="profile-timeline-item">
                      <div className="profile-timeline-marker" aria-hidden="true" />
                      <div className="profile-timeline-content">
                        <TagChip className="profile-timeline-period">{item.period}</TagChip>
                        <h4 className="profile-timeline-title">{item.title}</h4>
                        <p className="portfolio-kicker mb-2">{item.organisation}</p>
                        <p className="section-copy section-copy-compact mb-0">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <div className="mt-4">
                <h3 className="h5 fw-semibold mb-3 panel-title">{profile.skillsHeading}</h3>
                <div className="skill-groups">
                  {skillGroups.map((group) => (
                    <div key={group.title} className="skill-group">
                      <h4 className="skill-group-title">{group.title}</h4>
                      <div className="d-flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <TagChip key={skill}>{skill}</TagChip>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </TerminalReveal>
  );
}
