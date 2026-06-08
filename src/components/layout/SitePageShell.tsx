import Footer from '@/components/layout/Footer';
import SiteNavbar from '@/components/layout/SiteNavbar';

/////////////////////////////
//// SITE PAGE SHELL TYPES ///
/////////////////////////////

// Type SitePageShellProps: Expects the page content placed between navigation and footer.
type SitePageShellProps = {
  children: React.ReactNode;
};

/////////////////////////////////
//// SITE PAGE SHELL COMPONENT ///
/////////////////////////////////

// Component SitePageShell: Provides the fixed page structure around each site page.
export default function SitePageShell({ children }: SitePageShellProps) {
  return (
    <div className="site-page-shell">
      <SiteNavbar />
      <main id="main" className="site-page-main">
        {children}
      </main>
      <Footer />
    </div>
  );
}
