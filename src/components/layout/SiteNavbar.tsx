'use client';

import { useEffect, useRef, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { navigationContent } from '@/data/site';

/////////////////////////////
//// SITE NAVBAR COMPONENT ///
/////////////////////////////

// Component SiteNavbar: Renders the fixed navigation and closes the mobile menu outside the navbar.
export default function SiteNavbar() {
  const [isExpanded, setIsExpanded] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);

  // Block outsideClick: Closes the mobile navigation when the user clicks outside the navbar.
  useEffect(() => {
    if (!isExpanded) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navbarRef.current?.contains(event.target)
      ) {
        setIsExpanded(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isExpanded]);

  return (
    <Navbar
      ref={navbarRef}
      expand="lg"
      expanded={isExpanded}
      onToggle={setIsExpanded}
      className="py-3"
    >
      <Container>
        <Navbar.Brand href="/" className="fw-semibold">
          <span className="navbar-brand-prefix">{navigationContent.brandPrefix}</span>
          {navigationContent.brandName}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" className="navbar-toggler-custom" />
        <Navbar.Collapse id="nav" className="navbar-collapse-custom">
          <Nav className="ms-auto gap-2 align-items-center">
            {navigationContent.links.map((link) => (
              <Nav.Link
                key={link.href}
                href={link.href}
                onClick={() => setIsExpanded(false)}
              >
                {link.label}
              </Nav.Link>
            ))}
            <ThemeToggle />
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
