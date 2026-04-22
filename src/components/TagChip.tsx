type TagChipVariant = 'soft' | 'meta' | 'stack' | 'project';

type TagChipProps = {
  children: React.ReactNode;
  variant?: TagChipVariant;
  className?: string;
};

const variantClassNames: Record<TagChipVariant, string> = {
  soft: 'tag-chip tag-chip--soft',
  meta: 'tag-chip tag-chip--meta',
  stack: 'tag-chip tag-chip--stack',
  project: 'tag-chip tag-chip--project',
};

export default function TagChip({
  children,
  variant = 'soft',
  className,
}: TagChipProps) {
  const classes = [variantClassNames[variant], className].filter(Boolean).join(' ');

  return <span className={classes}>{children}</span>;
}
