interface BadgeProps {
  label: string;
  tone?: "neutral" | "brand" | "success" | "warning";
  size?: "sm" | "md";
  rounded?: "full" | "lg";
  className?: string;
}

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "bg-zinc-100 text-zinc-700 border-zinc-200",
  brand: "bg-rose-50 text-rose-700 border-rose-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-100 text-amber-800 border-amber-200",
};

const sizeClasses: Record<NonNullable<BadgeProps["size"]>, string> = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3 py-1 text-sm",
};

const roundedClasses: Record<NonNullable<BadgeProps["rounded"]>, string> = {
  full: "rounded-full",
  lg: "rounded-lg",
};

export const Badge = ({
  label,
  tone = "neutral",
  size = "md",
  rounded = "full",
  className = "",
}: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center border font-medium ${toneClasses[tone]} ${sizeClasses[size]} ${roundedClasses[rounded]} ${className}`}
    >
      {label}
    </span>
  );
};