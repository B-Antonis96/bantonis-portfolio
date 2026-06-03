import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

/////////////////////////
//// PAGE HEADER TYPES ///
/////////////////////////

// Type PageHeaderProps: Defines the compact title header used on standalone pages.
type PageHeaderProps = {
  title: string;
  backHref?: string;
  backLabel?: string;
};

/////////////////////////////
//// PAGE HEADER COMPONENT ///
/////////////////////////////

// Component PageHeader: Renders only the optional back link and the page title.
export default function PageHeader({
  title,
  backHref,
  backLabel,
}: PageHeaderProps) {
  const showBackLink = Boolean(backHref && backLabel);

  return (
    <Container>
      <div className="section-head-wrap portfolio-header page-header-compact">
        <Row className="align-items-end g-3 mb-4">
          <Col lg={9}>
            {showBackLink ? (
              <Link href={backHref ?? '/'} className="page-back-link mb-3">
                {backLabel}
              </Link>
            ) : null}
            <h1 className="fw-bold mb-0 project-detail-title">{title}</h1>
          </Col>
        </Row>
      </div>
    </Container>
  );
}
