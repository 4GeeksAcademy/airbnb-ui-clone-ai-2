interface RatingProps {
  value: number;
  reviewCount?: number;
  compact?: boolean;
  showIcon?: boolean;
  className?: string;
}

export const Rating = ({
  value,
  reviewCount,
  compact = false,
  showIcon = true,
  className = "",
}: RatingProps) => {
  return (
    <div className={`flex items-center gap-1 text-zinc-900 ${compact ? "text-sm" : "text-base"} ${className}`}>
      {showIcon ? <span aria-hidden="true">*</span> : null}
      <span className="font-medium">{value.toFixed(2)}</span>
      {typeof reviewCount === "number" ? <span className="text-zinc-500">({reviewCount})</span> : null}
    </div>
  );
};