import SiteNavbar from '@/components/SiteNavbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Metrics from '@/components/Metrics';
import Experience from '@/components/Experience';
import Link from 'next/link';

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
          heading="Featured Projects"
          subheading="Highlights with media case studies."
          headerBelow={(
            <Link href="/projects" className="btn btn-outline-light btn-sm">
              Bekijk alle projecten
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
