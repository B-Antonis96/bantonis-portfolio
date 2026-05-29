'use client';

import { useRef, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Alert from 'react-bootstrap/Alert';
import { homeContent } from '@/data/portfolio';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const { contact } = homeContent;

  // Keep a ref so both submit and reset can clear the uncontrolled form fields.
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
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
          <h2 className="fw-bold mb-2 terminal-title">{contact.heading}</h2>
          <p className="section-copy mb-4">
            {contact.description}
          </p>

          <Form ref={formRef} onSubmit={onSubmit}>
            <div className="d-grid gap-3" style={{ maxWidth: 720 }}>
              <Form.Group controlId="contactName">
                <Form.Label className="visually-hidden">{contact.fields.name.label}</Form.Label>
                <Form.Control
                  required
                  name="name"
                  placeholder={contact.fields.name.placeholder}
                  autoComplete="name"
                />
              </Form.Group>
              <Form.Group controlId="contactEmail">
                <Form.Label className="visually-hidden">{contact.fields.email.label}</Form.Label>
                <Form.Control
                  required
                  name="email"
                  type="email"
                  placeholder={contact.fields.email.placeholder}
                  autoComplete="email"
                />
              </Form.Group>
              <Form.Group controlId="contactMessage">
                <Form.Label className="visually-hidden">{contact.fields.message.label}</Form.Label>
                <Form.Control
                  required
                  name="message"
                  as="textarea"
                  rows={5}
                  placeholder={contact.fields.message.placeholder}
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button type="submit" variant="primary">{contact.sendLabel}</Button>
                <Button
                  type="button"
                  variant="outline-light"
                  onClick={resetForm}
                >
                  {contact.resetLabel}
                </Button>
              </div>

              {status === 'sent' && <Alert variant="success" className="mb-0">{contact.successMessage}</Alert>}
              {status === 'error' && <Alert variant="danger" className="mb-0">{contact.errorMessage}</Alert>}
            </div>
          </Form>
        </div>
      </Container>
    </section>
  );
}
