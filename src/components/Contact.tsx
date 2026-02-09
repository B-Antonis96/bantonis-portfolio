'use client';

import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alert from 'react-bootstrap/Alert';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('idle');

    // For now: demo-only. Later you can POST to /api/contact.
    try {
      await new Promise((r) => setTimeout(r, 400));
      setStatus('sent');
      (e.currentTarget as HTMLFormElement).reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <h2 className="fw-bold mb-2">Contact</h2>
          <p className="text-muted-custom mb-4">
            Drop a message. (Later you can wire this to a Spring Boot API, email, or database.)
          </p>

          <Form onSubmit={onSubmit}>
            <div className="d-grid gap-3" style={{ maxWidth: 720 }}>
              <Form.Group controlId="contactName">
                <Form.Label className="visually-hidden">Name</Form.Label>
                <Form.Control
                  required
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  className="bg-transparent text-white border-secondary"
                />
              </Form.Group>
              <Form.Group controlId="contactEmail">
                <Form.Label className="visually-hidden">Email</Form.Label>
                <Form.Control
                  required
                  name="email"
                  type="email"
                  placeholder="Your email"
                  autoComplete="email"
                  className="bg-transparent text-white border-secondary"
                />
              </Form.Group>
              <Form.Group controlId="contactMessage">
                <Form.Label className="visually-hidden">Message</Form.Label>
                <Form.Control
                  required
                  name="message"
                  as="textarea"
                  rows={5}
                  placeholder="Your message"
                  className="bg-transparent text-white border-secondary"
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="primary">Send</Button>
                <Button
                  type="button"
                  variant="outline-light"
                  onClick={() => setStatus('idle')}
                >
                  Reset
                </Button>
              </div>

              {status === 'sent' && <Alert variant="success" className="mb-0">Message sent!</Alert>}
              {status === 'error' && <Alert variant="danger" className="mb-0">Something went wrong.</Alert>}
            </div>
          </Form>
        </div>
      </Container>
    </section>
  );
}
