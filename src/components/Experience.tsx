import Container from 'react-bootstrap/Container';
import { experience } from '@/data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Container>
        <div className="section-head">
          <h2 className="fw-bold mb-1">Experience</h2>
          <p className="text-muted-custom mb-0">
            Focused on reliability, automation, and clear operational outcomes.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <div key={`${item.company}-${item.period}`} className="timeline-item glass">
              <div className="timeline-meta text-muted-custom">
                {item.period}
              </div>
              <h3 className="h5 fw-semibold mb-1">{item.title}</h3>
              <div className="text-muted-custom mb-2">{item.company}</div>
              <p className="mb-2">{item.summary}</p>
              <ul className="text-muted-custom mb-0">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
