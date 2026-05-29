'use client';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ThemeToggle from '@/components/ThemeToggle';
import { navigationContent } from '@/data/site';

export default function SiteNavbar() {
  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="/" className="fw-semibold">
          {navigationContent.brandLabel}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" className="navbar-toggler-custom" />
        <Navbar.Collapse id="nav" className="navbar-collapse-custom">
          <Nav className="ms-auto gap-2 align-items-center">
            {navigationContent.links.map((link) => (
              <Nav.Link key={link.href} href={link.href}>{link.label}</Nav.Link>
            ))}
            <ThemeToggle />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
