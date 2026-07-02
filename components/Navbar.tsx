"use client";

import { ReactNode, Suspense } from "react";
import Link from "next/link";
import { ProfileMenu } from "@/components/navbar/ProfileMenu";
import { SearchBar } from "@/components/navbar/SearchBar";

const iconClassName = "h-5 w-5 text-zinc-600";

const BrandMark = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-7 w-7">
    <path d="M16 5.5c2.2 0 4 1.3 5 3.4l5.2 11a5.3 5.3 0 0 1-4.8 7.6c-2 0-3.9-1.1-5-2.9l-.4-.7-.4.7a5.8 5.8 0 0 1-5 2.9A5.3 5.3 0 0 1 5.8 20L11 8.9a5.5 5.5 0 0 1 5-3.4Z" />
    <circle cx="16" cy="16" r="4.2" />
  </svg>
);

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9" />
    <path d="M12 3c-2.4 2.6-3.6 5.6-3.6 9s1.2 6.4 3.6 9" />
  </svg>
);

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M6.5 10.5V20h11V10.5" />
  </svg>
);

const BalloonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <ellipse cx="12" cy="9.5" rx="5.5" ry="6.5" />
    <path d="M12 16v3" />
    <path d="m10 21 2-2 2 2" />
  </svg>
);

const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M6.5 16.5h11L16 14v-3.1a4 4 0 1 0-8 0V14l-1.5 2.5Z" />
    <path d="M10.4 18.5a1.7 1.7 0 0 0 3.2 0" />
  </svg>
);

const topTabs = [
  { id: "all", label: "All", icon: <GlobeIcon /> },
  { id: "homes", label: "Homes", icon: <HomeIcon /> },
  { id: "experiences", label: "Experiences", icon: <BalloonIcon /> },
  { id: "services", label: "Services", icon: <BellIcon /> },
];

interface TopTab {
  id: string;
  label: string;
  icon: ReactNode;
}

const MenuLinesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-zinc-700">
    <path d="M5 7h14" />
    <path d="M5 12h14" />
    <path d="M5 17h14" />
  </svg>
);

export const Navbar = () => {
  const primaryTab = topTabs[0] as TopTab;

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto] items-center gap-3 py-3 md:grid-cols-[auto_1fr_auto] md:py-4">
          <Link href="/" className="inline-flex items-center gap-2 self-center text-rose-500">
            <BrandMark />
            <span className="text-xl font-semibold tracking-tight sm:text-2xl">stayfinder</span>
          </Link>

          <nav className="hidden items-center justify-center gap-8 md:flex lg:gap-10" aria-label="Primary categories">
            {topTabs.map((tab) => {
              const isActive = tab.id === primaryTab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  className={`inline-flex items-center gap-2 border-b-2 pb-2 text-[1.04rem] font-medium leading-none transition ${
                    isActive
                      ? "border-zinc-900 text-zinc-900"
                      : "border-transparent text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  <span aria-hidden="true" className="inline-flex h-8 w-8 items-center justify-center">
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="justify-self-end">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="hidden rounded-full px-3 py-2 text-[1.02rem] font-medium text-zinc-700 transition hover:bg-zinc-100 md:inline-flex"
              >
                Become a host
              </button>
              <button
                type="button"
                aria-label="Language settings"
                className="hidden h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 transition hover:bg-zinc-200 md:inline-flex"
              >
                <GlobeIcon />
              </button>
              <ProfileMenu icon={<MenuLinesIcon />} compact />
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-200 py-2 md:border-t-0 md:pb-5">
          <Suspense
            fallback={<div className="h-16 rounded-full border border-zinc-200 bg-white/70 md:h-12" />}
          >
            <div className="md:mx-auto md:w-full md:max-w-4xl">
              <SearchBar />
            </div>
          </Suspense>
        </div>
      </div>
    </header>
  );
};