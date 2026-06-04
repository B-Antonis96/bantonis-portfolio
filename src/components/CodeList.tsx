import type { ContentListVariant } from '@/types/content';

/////////////////////////
//// CODE LIST TYPES ///
/////////////////////////

// Type CodeListProps: Defines reusable portfolio lists with optional marker strength.
type CodeListProps = {
  items: string[];
  variant?: ContentListVariant;
  limit?: number;
  className?: string;
};

///////////////////////////
//// CODE LIST COMPONENT ///
///////////////////////////

// Component CodeList: Renders repeated content with either terminal markers or calm prose spacing.
export default function CodeList({
  items,
  variant = 'terminal',
  limit,
  className,
}: CodeListProps) {
  const visibleItems = limit ? items.slice(0, limit) : items;

  if (visibleItems.length === 0) {
    return null;
  }

  const classes = ['code-list', `code-list-${variant}`, className].filter(Boolean).join(' ');

  return (
    <ul className={classes}>
      {visibleItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
