import { Typography } from '@/app/components/Typography';
import { useFieldContext } from '@/app/hooks/form-context';
import { Pencil } from 'lucide-react';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

export function RecipeDiscoveryPromptField() {
  const field = useFieldContext<string>();
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(field.state.value.length > 0);
  const promptRef = useRef<HTMLTextAreaElement>(null);

  const expand = () => {
    setIsExpanded(true);
    requestAnimationFrame(() => promptRef.current?.focus());
  };

  return (
    <div
      className="flex cursor-text flex-col gap-2 rounded-xl bg-base-200/40 px-3 py-3 sm:px-6 sm:py-5"
      onClick={expand}
    >
      <Typography
        as="label"
        htmlFor="discovery-prompt"
        variant="body"
        weight="semibold"
        tone="secondary"
      >
        {t('recipes.discovery.criteria.prompt')}
      </Typography>
      <div className="flex items-start gap-2 border-b border-secondary/30 pb-2 text-secondary focus-within:border-secondary">
        <Pencil
          size={18}
          strokeWidth={2}
          aria-hidden="true"
          className="shrink-0"
        />
        <textarea
          ref={promptRef}
          id="discovery-prompt"
          value={field.state.value}
          onChange={(event) => field.handleChange(event.target.value)}
          onFocus={() => setIsExpanded(true)}
          onBlur={() => setIsExpanded(false)}
          placeholder={t('recipes.discovery.criteria.placeholder')}
          className={`min-w-0 flex-1 resize-none bg-transparent p-0 text-sm leading-5 text-secondary outline-none placeholder:text-secondary/70 ${isExpanded ? 'min-h-18' : 'h-6 overflow-hidden'}`}
        />
      </div>
    </div>
  );
}
