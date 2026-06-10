import type { DocumentLink } from '@/data/portfolio';
import { documentListContent } from '@/data/site';

/////////////////////////////
//// DOCUMENT LIST TYPES ///
/////////////////////////////

// Type DocumentListProps: Defines which documents and empty-state message the list shows.
type DocumentListProps = {
  documents: DocumentLink[];
  emptyState?: string;
};

////////////////////////////////
//// DOCUMENT LIST COMPONENT ///
////////////////////////////////

// Component DocumentList: Renders document cards as links when the file is available.
export default function DocumentList({
  documents,
  emptyState = 'No documents available.',
}: DocumentListProps) {
  // Block emptyState: Shows a compact message when no documents are available.
  if (documents.length === 0) {
    return <p className="section-copy section-copy-compact mb-0">{emptyState}</p>;
  }

  return (
    <div className="d-grid gap-3">
      {documents.map((document) => {
        // Block suffix: Combines status, format, and availability into metadata below the title.
        const suffix = [
          document.required ? 'Required' : undefined,
          document.format,
          document.passwordProtected ? 'Login required' : undefined,
          document.available === false ? 'To be added' : undefined,
        ]
          .filter(Boolean)
          .join(' • ');
        const isAvailable = Boolean(document.href && document.available !== false);

        // Block content: Keeps card content identical for clickable and non-clickable documents.
        const content = (
          <>
            <div className="document-card-title">{document.title}</div>
            {document.description ? (
              <p className="section-copy section-copy-compact mb-2">{document.description}</p>
            ) : null}
            {suffix ? <small className="footer-meta d-block mb-2">{suffix}</small> : null}
            {isAvailable ? (
              <span className="document-card-action">
                {documentListContent.openDocumentLabel}
                <span className="document-card-action-arrow" aria-hidden="true">
                  -&gt;
                </span>
              </span>
            ) : null}
          </>
        );

        if (isAvailable) {
          return (
            <a
              key={document.title}
              href={document.href}
              target={document.openInNewTab ? '_blank' : undefined}
              rel={document.openInNewTab ? 'noopener noreferrer' : undefined}
              className="portfolio-inner-panel document-card"
            >
              {content}
            </a>
          );
        }

        return (
          <div key={document.title} className="portfolio-inner-panel document-card" aria-disabled="true">
            {content}
          </div>
        );
      })}
    </div>
  );
}
