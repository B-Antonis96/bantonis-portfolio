import CodeList from '@/components/ui/CodeList';
import type { ContentListVariant } from '@/types/content';

////////////////////////////
//// DETAIL PANEL TYPES ///
////////////////////////////

// Type DetailPanelProps: Describes the content variants a calm detail section can show.
type DetailPanelProps = {
  title: string;
  body?: string;
  items?: string[];
  children?: React.ReactNode;
  className?: string;
  listVariant?: ContentListVariant;
};

///////////////////////////////
//// DETAIL PANEL COMPONENT ///
///////////////////////////////

// Component DetailPanel: Shows a title, text, list items, and child content in a calm section.
export default function DetailPanel({
  title,
  body,
  items,
  children,
  className,
  listVariant = 'terminal',
}: DetailPanelProps) {
  // Block panelClassName: Adds optional layout classes without losing the default panel style.
  return (
    <section className={`detail-panel mb-4${className ? ` ${className}` : ''}`}>
      <div className="detail-panel-body">
        <h2 className="portfolio-panel-title panel-title">{title}</h2>
        {body ? <p className="section-copy mb-0">{body}</p> : null}
        {items && items.length > 0 ? (
          <CodeList
            items={items}
            variant={listVariant}
            className={`mb-0${body ? ' mt-3' : ''}`}
          />
        ) : null}
        {children ? <div className={body || items?.length ? 'mt-3' : undefined}>{children}</div> : null}
      </div>
    </section>
  );
}
