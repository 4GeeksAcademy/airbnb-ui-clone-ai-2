import { ReactNode } from "react";

interface FilterChipProps {
  label: string;
  icon?: ReactNode;
  active?: boolean;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export const FilterChip = ({
  label,
  icon,
  active = false,
  onClick,
  disabled = false,
  className = "",
}: FilterChipProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex shrink-0 flex-col items-center gap-1 border-b-2 px-2 pb-2 pt-1 text-xs font-medium transition ${
        active
          ? "border-zinc-900 text-zinc-900"
          : "border-transparent text-zinc-500 hover:text-zinc-700"
      } disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {icon ? <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center">{icon}</span> : null}
      <span className="text-[0.93rem]">{label}</span>
    </button>
  );
};