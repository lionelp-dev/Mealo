import { Checkbox } from './checkbox';
import * as Popover from '@radix-ui/react-popover';
import { ChevronDown, type LucideIcon } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';

type TriggerProps = { label: string; icon: LucideIcon };

export function SelectionPopover({
  label,
  icon: Icon,
  open: controlledOpen,
  onOpenChange: onControlledOpenChange,
  children,
}: TriggerProps & {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [localOpen, setLocalOpen] = useState(false);
  const setOpen = onControlledOpenChange ?? setLocalOpen;

  return (
    <Popover.Root open={controlledOpen ?? localOpen} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button
          type="button"
          className="flex h-11 w-full min-w-0 items-center gap-2 rounded-lg border border-base-300 bg-base-100 px-3 text-left text-sm text-secondary focus-visible:outline-2"
        >
          <Icon size={16} className="shrink-0" />
          <span className="flex-1 truncate">{label}</span>
          <ChevronDown size={15} className="shrink-0" />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={label}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') {
              setOpen(false);
            }
          }}
          side="bottom"
          avoidCollisions={true}
          sideOffset={4}
          collisionPadding={8}
          className="z-50 max-h-[var(--radix-popover-content-available-height)] w-[max(15rem,var(--radix-popover-trigger-width))] max-w-[var(--radix-popover-content-available-width)] overflow-auto rounded-lg border border-base-300 bg-base-100 p-2 text-sm text-secondary shadow-lg"
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

type OptionsProps<T extends string> = {
  options: readonly { value: T; label: string }[];
  value: readonly T[];
  onValueChange: (value: T[]) => void;
};

export function SelectionOption({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className="flex min-w-0 cursor-pointer items-center justify-between gap-4 px-4 py-1 transition-colors select-none hover:bg-base-300/30"
    >
      <span>{label}</span>
      <Checkbox id={id} checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

export function CheckboxOptions<T extends string>({
  options,
  value,
  onValueChange,
}: OptionsProps<T>) {
  return (
    <div className="divide-y divide-base-300/40">
      {options.map((option) => {
        const checked = value.includes(option.value);
        return (
          <SelectionOption
            key={option.value}
            label={option.label}
            checked={checked}
            onChange={() =>
              onValueChange(
                checked
                  ? value.filter((item) => item !== option.value)
                  : [...value, option.value],
              )
            }
          />
        );
      })}
    </div>
  );
}

export function MultiSelect<T extends string>({
  label,
  icon,
  ...props
}: TriggerProps & OptionsProps<T>) {
  return (
    <SelectionPopover label={label} icon={icon}>
      <CheckboxOptions {...props} />
    </SelectionPopover>
  );
}
