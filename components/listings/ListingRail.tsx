"use client";

import { useRef } from "react";
import { Listing } from "@/types";
import { ListingCard } from "@/components/listings/ListingCard";

const ArrowRightIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const ArrowLeftIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M19 12H5" />
    <path d="m12 5-7 7 7 7" />
  </svg>
);

interface ListingRailProps {
  title: string;
  subtitle?: string;
  listings: Listing[];
}

export const ListingRail = ({ title, subtitle, listings }: ListingRailProps) => {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollRail = (direction: "left" | "right") => {
    const rail = railRef.current;

    if (!rail) {
      return;
    }

    const amount = Math.max(rail.clientWidth * 0.9, 360);
    rail.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="space-y-4 sm:space-y-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-[2.15rem]">{title}</h2>
            <button
              type="button"
              aria-label={`Explore ${title}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-zinc-700"
            >
              <ArrowRightIcon />
            </button>
          </div>
          {subtitle ? <p className="mt-1 text-sm text-zinc-600 sm:text-base">{subtitle}</p> : null}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => scrollRail("left")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition hover:bg-zinc-200"
          >
            <ArrowLeftIcon />
          </button>
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => scrollRail("right")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition hover:bg-zinc-200"
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      >
        {listings.map((listing, index) => (
          <div key={listing.id} className="w-[14.8rem] shrink-0 snap-start sm:w-[16.2rem] lg:w-[17rem]">
            <ListingCard listing={listing} eagerImage={index < 2} />
          </div>
        ))}
      </div>
    </section>
  );
};