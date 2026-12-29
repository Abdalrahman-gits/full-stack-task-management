import type { ComponentPropsWithRef, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ChevronDown } from "lucide-react";

type SelectProps = ComponentPropsWithRef<"select"> & {
  id: string;
  label: string;
  icon?: LucideIcon;
  error?: string;
  helper?: string;
  children: ReactNode;
};

export default function Select({
  id,
  label,
  icon: Icon,
  error,
  helper,
  className,
  children,
  ...selectProps
}: SelectProps) {
  const describedBy = error
    ? `${id}-error`
    : helper
      ? `${id}-helper`
      : undefined;

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-ink text-sm font-medium">
        {label}
      </label>

      <div className="border-subtle bg-card focus-within:border-action focus-within:ring-action/20 flex h-11 items-center gap-3 rounded-lg border px-4 transition focus-within:ring-2">
        {Icon && <Icon className="text-muted size-[18px] shrink-0" />}

        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`text-ink bg-card h-full flex-1 appearance-none text-sm outline-none ${className ?? ""}`}
          {...selectProps}
        >
          {children}
        </select>

        <ChevronDown className="text-muted pointer-events-none size-[18px] shrink-0" />
      </div>

      {error ? (
        <p id={`${id}-error`} className="text-presence-busy text-xs">
          {error}
        </p>
      ) : helper ? (
        <p id={`${id}-helper`} className="text-muted text-xs">
          {helper}
        </p>
      ) : null}
    </div>
  );
}
