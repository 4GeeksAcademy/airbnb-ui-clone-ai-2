"use client";

import { useEffect, useMemo, useState } from "react";
import { CategoryFilter } from "@/components/listings/CategoryFilter";
import { ListingRail } from "@/components/listings/ListingRail";
import { Spinner } from "@/components/Spinner";
import { getAllListings, getCategories } from "@/lib/listings";

const HomePage = () => {
  const query = "";
  const [activeCategory, setActiveCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  const listings = getAllListings();
  const categories = getCategories();

  useEffect(() => {
    const timeout = setTimeout(() => setIsLoading(false), 800);

    return () => clearTimeout(timeout);
  }, []);

  const filteredListings = useMemo(() => {
    return listings.filter((listing) => {
      const inCategory = activeCategory === "All" || listing.category === activeCategory;
      const inSearch =
        listing.title.toLowerCase().includes(query.toLowerCase()) ||
        listing.location.toLowerCase().includes(query.toLowerCase());

      return inCategory && inSearch;
    });
  }, [activeCategory, listings, query]);

  const popularHomes = useMemo(() => {
    return [...filteredListings]
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 7);
  }, [filteredListings]);

  const curatedHotels = useMemo(() => {
    const popularIds = new Set(popularHomes.map((listing) => listing.id));

    const nonPopular = filteredListings.filter((listing) => !popularIds.has(listing.id));

    if (nonPopular.length >= 4) {
      return nonPopular.slice(0, 7);
    }

    return [...filteredListings]
      .sort((a, b) => b.pricePerNight - a.pricePerNight)
      .slice(0, 7);
  }, [filteredListings, popularHomes]);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-4 py-6 sm:px-6 md:pt-10 lg:px-8">
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        className="md:hidden"
      />

      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <ListingRail title="Popular homes in Orlando" listings={popularHomes} />
          <ListingRail
            title="Great hotels for your next trip"
            subtitle="Plus, get Airbnb credit when you stay at a featured hotel."
            listings={curatedHotels}
          />
        </>
      )}
    </main>
  );
};

export default HomePage;
