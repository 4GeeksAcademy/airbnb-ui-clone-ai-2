"use client";

import { useEffect, useMemo, useState } from "react";
import { MapPlaceholder } from "@/components/catalog/MapPlaceholder";
import { SortControl } from "@/components/catalog/SortControl";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { Spinner } from "@/components/Spinner";
import { getAllListings, sortListings, SortOrder } from "@/lib/listings";

interface CatalogViewProps {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export const CatalogView = ({ location, checkIn, checkOut, guests }: CatalogViewProps) => {
  const [sortOrder, setSortOrder] = useState<SortOrder>("price-asc");
  const [isLoading, setIsLoading] = useState(true);

  const listings = getAllListings();

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 900);

    return () => clearTimeout(timeout);
  }, []);

  const filteredListings = useMemo(() => {
    if (!location) {
      return listings;
    }

    const query = location.toLowerCase();

    return listings.filter((listing) => {
      return (
        listing.location.toLowerCase().includes(query) ||
        listing.title.toLowerCase().includes(query)
      );
    });
  }, [listings, location]);

  const sortedListings = useMemo(() => {
    return sortListings(filteredListings, sortOrder);
  }, [filteredListings, sortOrder]);

  const searchSummary = [
    location ? `Location: ${location}` : "All locations",
    checkIn && checkOut ? `${checkIn} to ${checkOut}` : "Any dates",
    guests > 0 ? `${guests} guests` : "Any guests",
  ].join(" | ");

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Catalog</h1>
          <p className="text-sm text-zinc-600">{searchSummary}</p>
        </div>
        <SortControl value={sortOrder} onChange={setSortOrder} />
      </section>

      {isLoading ? (
        <Spinner />
      ) : (
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <ListingGrid listings={sortedListings} />
          <div className="xl:sticky xl:top-24">
            <MapPlaceholder listings={sortedListings} />
          </div>
        </section>
      )}
    </main>
  );
};