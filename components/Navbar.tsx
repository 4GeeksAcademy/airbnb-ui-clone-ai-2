"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ProfileMenu } from "@/components/navbar/ProfileMenu";
import { SearchBar } from "@/components/navbar/SearchBar";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] gap-x-3 gap-y-2 px-3 py-3 sm:px-6 sm:py-4 md:grid-cols-[auto_1fr_auto] md:items-center lg:px-8">
        <Link
          href="/"
          className="self-center text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl"
        >
          StayFinder
        </Link>

        <div className="col-span-2 border-t border-zinc-200 pt-2 md:col-span-1 md:border-t-0 md:px-4 md:pt-0 lg:px-8">
          <Suspense
            fallback={<div className="h-16 rounded-full border border-zinc-200 bg-white/70 md:h-12" />}
          >
            <SearchBar />
          </Suspense>
        </div>

        <div className="justify-self-end">
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
};