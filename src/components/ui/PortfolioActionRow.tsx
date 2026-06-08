type PortfolioActionRowProps = {
  children: React.ReactNode;
  className?: string;
};

// Component PortfolioActionRow: Groups card actions with the shared portfolio spacing.
export default function PortfolioActionRow({
  children,
  className,
}: PortfolioActionRowProps) {
  const rowClassName = ['project-card-actions', className].filter(Boolean).join(' ');

  return <div className={rowClassName}>{children}</div>;
}
