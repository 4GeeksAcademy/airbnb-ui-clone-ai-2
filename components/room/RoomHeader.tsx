import { StarRating } from "@/components/StarRating";
import { Listing } from "@/types";

interface RoomHeaderProps {
  listing: Listing;
}

export const RoomHeader = ({ listing }: RoomHeaderProps) => {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">{listing.title}</h1>
      <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-700">
        <StarRating value={listing.rating} reviewCount={listing.reviewCount} compact />
        <span>|</span>
        <span>{listing.location}</span>
      </div>
    </section>
  );
};