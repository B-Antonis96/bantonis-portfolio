import Image from 'next/image';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import TerminalReveal from '@/components/terminal-reveal/TerminalReveal';
import TagChip from '@/components/TagChip';
import { aboutTerminalContent } from '@/data/aboutTerminal';
import {
  aboutContacts,
  aboutSocials,
  homeContent,
  profile,
  skills,
} from '@/data/portfolio';

///////////////////////
//// ABOUT COMPONENT ///
///////////////////////

// Component About: Shows the terminal-gated profile block with contact details, socials, and skills.
export default function About() {
  // Block aboutContent: Reads all about copy and image metadata from the central portfolio data.
  const { about } = homeContent;

  return (
    <TerminalReveal
      {...aboutTerminalContent}
      documentDataAttribute="about-terminal"
      updateHashOnReveal
    >
      <Container>
        <div className="glass about-card p-4 p-md-5">
          <Row className="g-4">
            <Col lg={4}>
              <div
                className="glass about-avatar-frame d-inline-flex align-items-center justify-content-center"
              >
                <Image
                  src={about.image.src}
                  alt={`${profile.name} ${about.photoAltSuffix}`}
                  width={about.image.width}
                  height={about.image.height}
                  className="about-avatar-image"
                />
              </div>
            </Col>

            <Col lg={8}>
              <h2 className="fw-bold mb-2 terminal-title">{about.heading}</h2>
              <p className="section-copy mb-3">{about.intro}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="section-copy section-copy-compact mb-3">
                  {paragraph}
                </p>
              ))}

              <div className="d-flex flex-wrap gap-2 mb-4">
                <a
                  href={about.cv.href}
                  download={about.cv.downloadName}
                  className="btn btn-amber btn-sm"
                >
                  {about.cv.label}
                </a>
              </div>

              <Row className="g-4">
                <Col md={6}>
                  <h3 className="h5 fw-semibold mb-3 panel-title">{about.contactHeading}</h3>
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
                </Col>

                <Col md={6}>
                  <h3 className="h5 fw-semibold mb-3 panel-title">{about.socialsHeading}</h3>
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
                </Col>
              </Row>

              <div className="mt-4">
                <h3 className="h5 fw-semibold mb-3 panel-title">{about.skillsHeading}</h3>
                <div className="d-flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <TagChip key={skill}>{skill}</TagChip>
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
