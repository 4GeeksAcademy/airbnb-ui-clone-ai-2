import { Rating } from "@/components/ui/Rating";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Listing } from "@/types";

interface RoomHeaderProps {
  listing: Listing;
}

export const RoomHeader = ({ listing }: RoomHeaderProps) => {
  return (
    <section className="space-y-3">
      <SectionTitle title={listing.title} as="h1" />
      <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-700">
        <Rating value={listing.rating} reviewCount={listing.reviewCount} compact />
        <span>|</span>
        <span>{listing.location}</span>
      </div>
    </section>
  );
};