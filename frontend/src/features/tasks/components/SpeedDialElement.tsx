import type { LucideIcon } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { NavLink } from "react-router";

type SpeedDialElementProps = {
  path?: string;
  label: string;
  icon: LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;
  onClick: () => void;
};

function SpeedDialElement({
  path,
  label,
  icon: Icon,
  onClick,
}: SpeedDialElementProps) {
  if (path)
    return (
      <li key={path}>
        <NavLink
          to={path}
          onClick={onClick}
          className="flex items-center gap-3 capitalize"
        >
          {({ isActive }) => (
            <>
              <span
                className={`shadow-card rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground"
                }`}
              >
                {label}
              </span>

              <span
                className={`shadow-card flex size-11 items-center justify-center rounded-full border transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-icon hover:bg-accent"
                }`}
              >
                <Icon className="size-5" />
              </span>
            </>
          )}
        </NavLink>
      </li>
    );

  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="flex items-center gap-3 capitalize"
      >
        <span className="bg-card text-destructive shadow-card rounded-md px-3 py-2 text-sm">
          logout
        </span>

        <span className="bg-destructive/10 text-destructive shadow-card hover:bg-destructive/20 flex size-11 items-center justify-center rounded-full transition-colors">
          <Icon className="size-5" />
        </span>
      </button>
    </li>
  );
}

export default SpeedDialElement;
