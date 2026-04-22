'use client';

import { useRef, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alert from 'react-bootstrap/Alert';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  // Keep a ref so both submit and reset can clear the uncontrolled form fields.
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('idle');

    // For now: demo-only. Later you can POST to /api/contact.
    try {
      await new Promise((r) => setTimeout(r, 400));
      setStatus('sent');
      formRef.current?.reset();
    } catch {
      setStatus('error');
    }
  }

  function resetForm() {
    formRef.current?.reset();
    setStatus('idle');
  }

  return (
    <section id="contact" className="section">
      <Container>
        <div className="glass p-4 p-md-5">
          <h2 className="fw-bold mb-2 terminal-title">Contact</h2>
          <p className="section-copy mb-4">
            Drop a message. (Later you can wire this to a Spring Boot API, email, or database.)
          </p>

          <Form ref={formRef} onSubmit={onSubmit}>
            <div className="d-grid gap-3" style={{ maxWidth: 720 }}>
              <Form.Group controlId="contactName">
                <Form.Label className="visually-hidden">Name</Form.Label>
                <Form.Control
                  required
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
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
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="primary">Send</Button>
                <Button
                  type="button"
                  variant="outline-light"
                  onClick={resetForm}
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
