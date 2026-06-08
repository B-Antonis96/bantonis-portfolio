import Container from 'react-bootstrap/Container';
import { profile } from '@/data/portfolio';
import { footerContent } from '@/data/site';

////////////////////////
//// FOOTER COMPONENT ///
////////////////////////

// Component Footer: Shows the portfolio footer with the current year and build label.
export default function Footer() {
  return (
    <footer className="site-footer pb-5">
      <Container className="text-center footer-meta">
        <small>
          © {new Date().getFullYear()} {profile.name} — {footerContent.builtWithLabel}
        </small>
      </Container>
    </footer>
  );
}
