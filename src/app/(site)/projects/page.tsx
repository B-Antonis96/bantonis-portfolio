import Link from 'next/link';
import SiteNavbar from '@/components/SiteNavbar';
import Projects from '@/components/Projects';
import Footer from '@/components/Footer';
import { pageContent } from '@/data/site';

export const metadata = {
  title: pageContent.projects.metadataTitle,
  description: pageContent.projects.metadataDescription,
};

export default function ProjectsPage() {
  return (
    <>
      <SiteNavbar />
      <main id="main">
        <Projects
          heading={pageContent.projects.heading}
          subheading={pageContent.projects.subheading}
          headerBelow={
            <Link href="/" className="btn btn-amber btn-sm">
              {pageContent.projects.backHomeLabel}
            </Link>
          }
        />
      </main>
      <Footer />
    </>
  );
}
