import { RecipeDiscoveryModeHeader } from './recipe-discovery-mode-header';
import type { PropsWithChildren } from 'react';

export function RecipeDiscoverySection({ children }: PropsWithChildren) {
  return (
    <section className="flex h-full min-h-0 flex-col gap-5 overflow-y-auto px-3 py-5 sm:gap-6 sm:p-8">
      <RecipeDiscoveryModeHeader />
      {children}
    </section>
  );
}
