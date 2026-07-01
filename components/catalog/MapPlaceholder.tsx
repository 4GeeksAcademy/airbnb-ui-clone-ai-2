import { Listing } from "@/types";

interface MapPlaceholderProps {
  listings: Listing[];
}

const pinOffsets = [
  "left-[18%] top-[28%]",
  "left-[52%] top-[45%]",
  "left-[70%] top-[34%]",
  "left-[40%] top-[66%]",
  "left-[63%] top-[74%]",
  "left-[25%] top-[58%]",
];

export const MapPlaceholder = ({ listings }: MapPlaceholderProps) => {
  return (
    <section className="relative h-[18rem] overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 sm:h-[24rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#ffffff_0%,_#f4f4f5_45%,_#e4e4e7_100%)]" />

      {listings.slice(0, 6).map((listing, index) => (
        <div key={listing.id} className={`absolute ${pinOffsets[index]} -translate-x-1/2 -translate-y-1/2`}>
          <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-md sm:px-3 sm:text-xs">
            ${listing.pricePerNight}
          </span>
        </div>
      ))}

      <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-zinc-600">
        Static map preview
      </div>
    </section>
  );
};