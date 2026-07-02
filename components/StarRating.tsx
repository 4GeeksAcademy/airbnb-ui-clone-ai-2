import { Rating } from "@/components/ui/Rating";

interface StarRatingProps {
  value: number;
  reviewCount?: number;
  compact?: boolean;
}

export const StarRating = ({ value, reviewCount, compact = false }: StarRatingProps) => {
  return <Rating value={value} reviewCount={reviewCount} compact={compact} />;
};