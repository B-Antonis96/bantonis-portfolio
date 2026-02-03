'use client';

import { useMemo, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { projects } from '@/data/portfolio';

export default function Projects() {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string>('all');

  const allTags = useMemo(() => {
    const s = new Set<string>();
    projects.forEach(p => p.tags.forEach(t => s.add(t)));
    return ['all', ...Array.from(s).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(p => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q));

      const matchesTag = tag === 'all' || p.tags.includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [query, tag]);

  return (
    <section id="projects" className="section">
      <Container>
        <Row className="align-items-end g-3 mb-3">
          <Col md={6}>
            <h2 className="fw-bold mb-1">Projects</h2>
            <div className="text-muted-custom">A selection of work and experiments.</div>
          </Col>
          <Col md={6}>
            <Row className="g-2">
              <Col xs={7}>
                <Form.Control
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search projects..."
                  className="bg-transparent text-white border-secondary"
                />
              </Col>
              <Col xs={5}>
                <Form.Select
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="bg-transparent text-white border-secondary"
                >
                  {allTags.map(t => (
                    <option key={t} value={t} style={{ color: '#000' }}>
                      {t === 'all' ? 'All tags' : t}
                    </option>
                  ))}
                </Form.Select>
              </Col>
            </Row>
          </Col>
        </Row>

        <Row className="g-3">
          {filtered.map((p) => (
            <Col key={p.slug} md={6} lg={4}>
              <Card className="glass h-100 text-white">
                <Card.Body className="p-4">
                  <Card.Title className="fw-semibold">{p.title}</Card.Title>
                  <Card.Text className="text-muted-custom">{p.summary}</Card.Text>

                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {p.tags.map(t => (
                      <Badge key={t} className="badge-soft">{t}</Badge>
                    ))}
                  </div>

                  <ul className="text-muted-custom mb-3">
                    {p.highlights.slice(0, 2).map(h => <li key={h}>{h}</li>)}
                  </ul>

                  <div className="d-flex flex-wrap gap-2">
                    {p.links.map(l => (
                      <Button
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        size="sm"
                        variant="outline-light"
                      >
                        {l.label}
                      </Button>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
