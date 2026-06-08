import TagChip from '@/components/ui/TagChip';
import { getTextItems } from '@/utils/content';

type StackStripProps = {
  label: string;
  tags?: string[];
  className?: string;
  chipClassName?: string;
};

// Component StackStrip: Renders compact technology/tag strips with shared chip styling.
export default function StackStrip({
  label,
  tags,
  className,
  chipClassName = 'portfolio-stack-chip',
}: StackStripProps) {
  const visibleTags = getTextItems(tags);

  if (visibleTags.length === 0) {
    return null;
  }

  const stripClassName = ['portfolio-stack-strip', className].filter(Boolean).join(' ');

  return (
    <div className={stripClassName}>
      <span className="portfolio-stack-label">{label}</span>
      <div className="portfolio-stack-tags">
        {visibleTags.map((tag) => (
          <TagChip key={tag} className={chipClassName}>
            {tag}
          </TagChip>
        ))}
      </div>
    </div>
  );
}
