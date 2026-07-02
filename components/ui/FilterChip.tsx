interface FilterChipProps {
  label: string;
  icon?: string;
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
      className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-zinc-900 bg-zinc-900 text-white"
          : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
      } disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <span>{label}</span>
    </button>
  );
};