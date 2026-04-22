type TagChipProps = {
  children: React.ReactNode;
  className?: string;
};

export default function TagChip({
  children,
  className,
}: TagChipProps) {
  const classes = ['tag-chip', className].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
}
