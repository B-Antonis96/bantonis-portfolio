import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import SiteNavbar from '@/components/SiteNavbar';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Projects — Bryan Antonis',
  description: 'Project case studies, media, and outcomes.',
};

export default function ProjectsPage() {
  return (
    <>
      <SiteNavbar />
      <main id="main">
        <Projects
          heading="All Projects"
          subheading="Browse every case study and experiment."
          headerBelow={
            <Link href="/" className="btn btn-amber btn-sm">
              Back to home
            </Link>
          }
        />
      </main>
      <Footer />
    </>
  );
}
