import { Typography } from '@/app/components/Typography';
import { cn } from '@/app/lib/';
import { useTranslation } from 'react-i18next';

export function SelectionCountBadge({
  count,
  className,
}: {
  count: number;
  className?: string;
}) {
  const { t } = useTranslation();
  if (count <= 0) return null;
  return (
    <Typography
      as="span"
      variant="caption"
      tone="inherit"
      weight="semibold"
      className={cn(
        'flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1.5 text-secondary-content',
        className,
      )}
    >
      <span aria-hidden="true">{count}</span>
      <span className="sr-only">
        {t('recipes.discovery.criteria.selections', { count })}
      </span>
    </Typography>
  );
}
