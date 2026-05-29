'use client';

import { useMemo, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Link from 'next/link';

import TagChip from '@/components/TagChip';
import { projectsBrowserContent } from '@/data/site';
import { projects } from '@/data/portfolio';

type ProjectsProps = {
  featuredOnly?: boolean;
  limit?: number;
  hideFilters?: boolean;
  heading?: string;
  subheading?: string;
  headerBelow?: React.ReactNode;
};

export default function Projects({
  featuredOnly = false,
  limit,
  hideFilters = false,
  heading = projectsBrowserContent.defaultHeading,
  subheading = projectsBrowserContent.defaultSubheading,
  headerBelow,
}: ProjectsProps) {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string>('all');

  const allTags = useMemo(() => {
    // Derive filter options directly from project data so the dropdown stays in sync.
    const s = new Set<string>();
    projects.forEach(p => p.tags.forEach(t => s.add(t)));
    return ['all', ...Array.from(s).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filtered = useMemo(() => {
    const base = featuredOnly ? projects.filter((p) => p.featured) : projects;
    const q = query.trim().toLowerCase();

    // Search checks title, summary, and tags to keep the filter simple but useful.
    return base.filter(p => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q));

      const matchesTag = tag === 'all' || p.tags.includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [featuredOnly, query, tag]);

  const visible = useMemo(() => {
    // Reuse the same component on the homepage and the full projects page.
    if (!limit) return filtered;
    return filtered.slice(0, limit);
  }, [filtered, limit]);

  return (
    <section id="projects" className="section">
      <Container>
        <div className="section-head-wrap">
          <Row className="align-items-end g-3 mb-3">
            <Col md={6}>
              <h2 className="fw-bold mb-1">{heading}</h2>
              <div className="section-copy section-copy-compact">{subheading}</div>
              {headerBelow ? <div className="mt-3">{headerBelow}</div> : null}
            </Col>
            <Col md={6} className={hideFilters ? 'd-none' : undefined}>
              <Row className="g-2">
                <Col xs={7}>
                  <Form.Control
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={projectsBrowserContent.searchPlaceholder}
                  />
                </Col>
                <Col xs={5}>
                  <Form.Select
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                  >
                    {allTags.map(t => (
                      <option key={t} value={t}>
                        {t === 'all' ? projectsBrowserContent.allTagsLabel : t}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              </Row>
            </Col>
          </Row>
        </div>

        <Row className="g-3">
          {visible.map((p) => (
            <Col key={p.slug} md={6} lg={4}>
              <Card className="glass project-card h-100">
                <Card.Body className="project-card-body p-4 d-flex flex-column">
                  <Card.Title className="project-title fw-semibold">{p.title}</Card.Title>
                  <Card.Text className="project-summary">
                    {p.summary}
                  </Card.Text>
                  <div className="project-meta">
                    <span>{p.role}</span>
                    <span className="project-meta-separator" aria-hidden="true">
                      •
                    </span>
                    <span>{p.timeline}</span>
                  </div>

                  <div className="project-tags">
                    {p.tags.map(t => (
                      <TagChip key={t}>{t}</TagChip>
                    ))}
                  </div>

                  <ul className="project-highlights">
                    {p.highlights.slice(0, 2).map(h => <li key={h}>{h}</li>)}
                  </ul>

                  <div className="d-flex flex-wrap gap-2 mt-auto">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="btn btn-primary btn-sm"
                    >
                      {projectsBrowserContent.viewDetailsLabel}
                    </Link>
                    {p.links.map(l => (
                      <Button
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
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
