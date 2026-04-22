import SiteNavbar from '@/components/SiteNavbar';
import Footer from '@/components/Footer';
import InternshipCaseStudy from '@/components/InternshipCaseStudy';

export const metadata = {
  title: 'Internship — Bryan Antonis',
  description: 'A case study page about my internship work in platform reliability, automation, and operations.',
};

export default function InternshipPage() {
  return (
    <>
      <SiteNavbar />
      <main id="main">
        <InternshipCaseStudy />
      </main>
      <Footer />
    </>
  );
}
