interface StarRatingProps {
  value: number;
  reviewCount?: number;
  compact?: boolean;
}

export const StarRating = ({ value, reviewCount, compact = false }: StarRatingProps) => {
  return (
    <div className={`flex items-center gap-1 text-zinc-900 ${compact ? "text-sm" : "text-base"}`}>
      <span aria-hidden="true">*</span>
      <span className="font-medium">{value.toFixed(2)}</span>
      {typeof reviewCount === "number" ? (
        <span className="text-zinc-500">({reviewCount})</span>
      ) : null}
    </div>
  );
};