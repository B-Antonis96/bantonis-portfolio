import Container from 'react-bootstrap/Container';
import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="pb-5">
      <Container className="text-center text-muted-custom">
        <small>
          © {new Date().getFullYear()} {profile.name} — Built with Next.js + React-Bootstrap
        </small>
      </Container>
    </footer>
  );
}
