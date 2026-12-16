import { Typography } from '@/app/components/Typography';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function RemovableFilterBadge({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      onClick={onRemove}
      aria-label={t('recipes.index.removeFilter', { label })}
      className="badge h-8 max-w-40 gap-1.5 border-0 bg-secondary/10 px-3 text-sm font-normal text-secondary"
    >
      <Typography
        as="span"
        variant="body-sm"
        tone="inherit"
        className="truncate"
      >
        {label}
      </Typography>
      <X size={14} className="shrink-0" aria-hidden="true" />
    </button>
  );
}
