type PortfolioCardProps = {
  children: React.ReactNode;
  beforeBody?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
};

// Component PortfolioCard: Keeps the shared glass portfolio card markup in one place.
export default function PortfolioCard({
  children,
  beforeBody,
  className,
  bodyClassName,
}: PortfolioCardProps) {
  const cardClassName = ['glass', 'portfolio-card', className].filter(Boolean).join(' ');
  const cardBodyClassName = ['portfolio-card-body', bodyClassName].filter(Boolean).join(' ');

  return (
    <div className={cardClassName}>
      {beforeBody}
      <div className={cardBodyClassName}>{children}</div>
    </div>
  );
}
