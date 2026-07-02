"use client";

import { useEffect, useMemo, useState } from "react";
import { CategoryFilter } from "@/components/listings/CategoryFilter";
import { ListingGrid } from "@/components/listings/ListingGrid";
import { Spinner } from "@/components/Spinner";
import { SearchInput } from "@/components/ui/SearchInput";
import { SectionTitle } from "@/components/ui/SectionTitle";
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
        <SectionTitle
          as="h1"
          title="Find your next stay"
          subtitle="Search homes by location and browse curated categories."
          className="!block"
        />

        <SearchInput
          id="home-search"
          label="Search places"
          value={query}
          onChange={setQuery}
          type="search"
          placeholder="Try Austin, cabins, or beach"
          className="mt-4 rounded-2xl border-zinc-300 bg-white px-4 py-3"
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
