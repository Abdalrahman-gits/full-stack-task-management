import type { ComponentPropsWithRef } from "react";
import type { LucideIcon } from "lucide-react";

type TextAreaProps = ComponentPropsWithRef<"textarea"> & {
  id: string;
  label: string;
  icon?: LucideIcon;
  error?: string;
  helper?: string;
};

export default function TextArea({
  id,
  label,
  icon: Icon,
  error,
  helper,
  className,
  rows = 3,
  ...textareaProps
}: TextAreaProps) {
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

      <div className="border-subtle bg-card focus-within:border-action focus-within:ring-action/20 flex items-start gap-3 rounded-lg border px-4 py-2.5 transition focus-within:ring-2">
        {Icon && (
          <Icon className="text-muted mt-0.5 size-[18px] shrink-0" />
        )}

        <textarea
          id={id}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`text-ink placeholder:text-muted min-h-16 flex-1 resize-none bg-transparent text-sm outline-none ${className ?? ""}`}
          {...textareaProps}
        />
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
