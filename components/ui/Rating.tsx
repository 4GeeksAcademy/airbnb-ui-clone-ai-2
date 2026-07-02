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
      {showIcon ? (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="m12 3.5 2.7 5.5 6.1.9-4.4 4.2 1 6-5.4-2.9-5.4 2.9 1-6-4.4-4.2 6.1-.9L12 3.5Z" />
        </svg>
      ) : null}
      <span className="font-medium">{value.toFixed(2)}</span>
      {typeof reviewCount === "number" ? <span className="text-zinc-500">({reviewCount})</span> : null}
    </div>
  );
};