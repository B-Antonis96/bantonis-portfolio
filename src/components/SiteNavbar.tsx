'use client';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ThemeToggle from '@/components/ThemeToggle';

export default function SiteNavbar() {
  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="/" className="fw-semibold">
          {'<'}Portfolio{'/>'}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" className="navbar-toggler-custom" />
        <Navbar.Collapse id="nav" className="navbar-collapse-custom">
          <Nav className="ms-auto gap-2 align-items-center">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/#experience">Experience</Nav.Link>
            <Nav.Link href="/#about">About</Nav.Link>
            <Nav.Link href="/#contact">Contact</Nav.Link>
            <Nav.Link href="/projects">Projects</Nav.Link>
            <Nav.Link href="/internship">Internship</Nav.Link>
            <ThemeToggle />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
