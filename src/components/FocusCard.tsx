type FocusCardProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
  titleAs?: 'h2' | 'h3';
};

export default function FocusCard({
  title,
  description,
  children,
  titleAs: Title = 'h3',
}: FocusCardProps) {
  return (
    <div className="glass portfolio-focus-card h-100">
      <Title className="portfolio-focus-title">{title}</Title>
      {description ? <p className="portfolio-focus-copy mb-0">{description}</p> : null}
      {children}
    </div>
  );
}
