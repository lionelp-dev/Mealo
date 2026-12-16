import { Typography } from '@/app/components/Typography';
import type { ReactNode } from 'react';

const variants = {
  criteria: 'badge badge-soft badge-lg badge-secondary',
  meta: 'badge h-8 gap-1.5 border-base-300 bg-base-100 px-3',
};

export function RecipeDiscoveryBadge({
  children,
  variant = 'criteria',
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
}) {
  return (
    <Typography
      as="span"
      variant="body-sm"
      weight={variant === 'meta' ? 'medium' : undefined}
      className={variants[variant]}
    >
      {children}
    </Typography>
  );
}
