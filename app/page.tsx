"use client";

import { useEffect, useMemo, useState } from "react";
import { CategoryFilter } from "@/components/listings/CategoryFilter";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { Spinner } from "@/components/Spinner";
import { getAllListings, getCategories } from "@/lib/listings";

const HomePage = () => {
  const [query, setQuery] = useState("");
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

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
          Find your next stay
        </h1>
        <p className="mt-2 text-sm text-zinc-600 sm:text-base">
          Search homes by location and browse curated categories.
        </p>

        <label className="mt-4 block text-sm font-medium text-zinc-700" htmlFor="home-search">
          Search places
        </label>
        <input
          id="home-search"
          type="search"
          placeholder="Try Austin, cabins, or beach"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="mt-2 w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-zinc-400 focus:ring-2 focus:ring-rose-200"
        />
      </section>

      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {isLoading ? <Spinner /> : <ListingGrid listings={filteredListings} />}
    </main>
  );
};

export default HomePage;
