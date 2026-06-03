////////////////////////////
//// DETAIL PANEL TYPES ///
////////////////////////////

// Type DetailPanelProps: Describes the content variants a detail panel can show.
type DetailPanelProps = {
  title: string;
  command?: string;
  body?: string;
  items?: string[];
  children?: React.ReactNode;
  className?: string;
};

///////////////////////////////
//// DETAIL PANEL COMPONENT ///
///////////////////////////////

// Component DetailPanel: Shows a title, optional command line, text, list items, and child content.
export default function DetailPanel({
  title,
  command,
  body,
  items,
  children,
  className,
}: DetailPanelProps) {
  // Block panelClassName: Adds optional layout classes without losing the default panel style.
  return (
    <section className={`glass detail-panel mb-4${className ? ` ${className}` : ''}`}>
      {command ? (
        <div className="portfolio-command-bar">
          <p className="portfolio-command mb-0">{command}</p>
        </div>
      ) : null}

      <div className="detail-panel-body">
        <h2 className="portfolio-panel-title panel-title">{title}</h2>
        {body ? <p className="section-copy mb-0">{body}</p> : null}
        {items && items.length > 0 ? (
          <ul className={`code-list mb-0${body ? ' mt-3' : ''}`}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        {children ? <div className={body || items?.length ? 'mt-3' : undefined}>{children}</div> : null}
      </div>
    </section>
  );
}
