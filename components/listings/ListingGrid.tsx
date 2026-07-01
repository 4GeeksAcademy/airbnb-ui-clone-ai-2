import { Listing } from "@/types";
import { ListingCard } from "@/components/listings/ListingCard";

interface ListingGridProps {
  listings: Listing[];
}

export const ListingGrid = ({ listings }: ListingGridProps) => {
  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center text-zinc-600">
        No listings match your current filters.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((listing, index) => (
        <ListingCard key={listing.id} listing={listing} eagerImage={index < 2} />
      ))}
    </div>
  );
};