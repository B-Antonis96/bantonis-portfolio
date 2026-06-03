///////////////////////
//// TAG CHIP TYPES ///
///////////////////////

// Type TagChipProps: Allows tag text and an optional extra CSS class.
type TagChipProps = {
  children: React.ReactNode;
  className?: string;
};

///////////////////////////
//// TAG CHIP COMPONENT ///
///////////////////////////

// Component TagChip: Renders short metadata or tech tags with the shared chip style.
export default function TagChip({
  children,
  className,
}: TagChipProps) {
  // Block classes: Combines the base style with an optional contextual variant.
  const classes = ['tag-chip', className].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
}
