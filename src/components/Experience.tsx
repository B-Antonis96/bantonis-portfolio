import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import { experience, homeContent } from '@/data/portfolio';

export default function Experience() {
  const { experience: experienceContent } = homeContent;

  return (
    <section id="experience" className="section">
      <Container>
        <div className="section-head">
          <h2 className="fw-bold mb-1">{experienceContent.heading}</h2>
          <p className="section-copy section-copy-compact mb-0">
            {experienceContent.description}
          </p>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <div key={`${item.company}-${item.period}`} className="timeline-item glass">
              <div className="timeline-meta">
                {item.period}
              </div>
              <h3 className="h5 fw-semibold mb-1">{item.title}</h3>
              <div className="entry-subtitle mb-2">{item.company}</div>
              <p className="section-copy section-copy-compact mb-2">{item.summary}</p>
              <ul className="code-list code-list-compact mb-0">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              {/* Only show the extra CTA for timeline items that have a longer write-up. */}
              {item.caseStudyHref ? (
                <div className="mt-3">
                  <Link href={item.caseStudyHref} className="btn btn-outline-light btn-sm">
                    {item.caseStudyLabel ?? experienceContent.fallbackCaseStudyLabel}
                  </Link>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
