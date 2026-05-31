type DetailPanelProps = {
  title: string;
  body?: string;
  items?: string[];
  children?: React.ReactNode;
};

export default function DetailPanel({
  title,
  body,
  items,
  children,
}: DetailPanelProps) {
  return (
    <div className="glass p-4 mb-4">
      <h2 className="h5 fw-semibold mb-3 panel-title">{title}</h2>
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
  );
}
