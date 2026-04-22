import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { metrics } from '@/data/portfolio';

export default function Metrics() {
  return (
    <section className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <Row className="g-3">
            <Col md={4}>
              <h2 className="fw-bold mb-2 terminal-title">Impact Snapshot</h2>
              <p className="section-copy mb-0">
                Operational focus, measured by reliability and delivery outcomes.
              </p>
            </Col>
            <Col md={8}>
              <div className="metric-grid">
                {metrics.map((m) => (
                  <div key={m.label} className="metric-card glass">
                    <div className="metric-value">{m.value}</div>
                    <div className="metric-label text-muted-custom">{m.label}</div>
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}
