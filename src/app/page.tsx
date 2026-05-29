import SiteNavbar from '@/components/SiteNavbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Metrics from '@/components/Metrics';
import Experience from '@/components/Experience';
import Link from 'next/link';
import { homeContent } from '@/data/portfolio';
import { pageContent } from '@/data/site';

export default function HomePage() {
  return (
    <>
      <SiteNavbar />
      <main id="main">
        <Hero />
        <Metrics />
        <Projects
          featuredOnly
          limit={3}
          hideFilters
          heading={homeContent.featuredProjects.heading}
          subheading={homeContent.featuredProjects.subheading}
          headerBelow={(
            <Link href="/projects" className="btn btn-amber btn-sm">
              {pageContent.home.featuredProjects.allProjectsLabel}
            </Link>
          )}
        />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
