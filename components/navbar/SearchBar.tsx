"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DatePicker } from "@/components/navbar/DatePicker";
import { DestinationInput } from "@/components/navbar/DestinationInput";
import { GuestSelector } from "@/components/navbar/GuestSelector";
import { SearchButton } from "@/components/navbar/SearchButton";

interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

export const SearchBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialDestination = searchParams.get("location") ?? "";
  const initialCheckIn = searchParams.get("checkIn") ?? "";
  const initialCheckOut = searchParams.get("checkOut") ?? "";
  const initialGuestsRaw = Number(searchParams.get("guests") ?? "0");
  const initialGuests = Number.isNaN(initialGuestsRaw) || initialGuestsRaw < 0 ? 0 : initialGuestsRaw;

  const [destination, setDestination] = useState(initialDestination);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [dateOpen, setDateOpen] = useState(false);
  const [guestOpen, setGuestOpen] = useState(false);
  const [adults, setAdults] = useState(initialGuests);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);

  const wrapperRef = useRef<HTMLFormElement>(null);

  const guestCounts = useMemo<GuestCounts>(() => {
    return {
      adults,
      children,
      infants,
      pets,
    };
  }, [adults, children, infants, pets]);

  const totalGuests = useMemo(() => {
    return guestCounts.adults + guestCounts.children + guestCounts.infants + guestCounts.pets;
  }, [guestCounts]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setDateOpen(false);
        setGuestOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDateOpen(false);
        setGuestOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (destination.trim()) {
      params.set("location", destination.trim());
    }

    if (checkIn) {
      params.set("checkIn", checkIn);
    }

    if (checkOut) {
      params.set("checkOut", checkOut);
    }

    if (totalGuests > 0) {
      params.set("guests", String(totalGuests));
    }

    const query = params.toString();
    router.push(query ? `/catalog?${query}` : "/catalog");

    setDateOpen(false);
    setGuestOpen(false);
  };

  return (
    <form
      ref={wrapperRef}
      onSubmit={submitSearch}
      role="search"
      aria-label="Stay search form"
      className="relative flex w-full flex-col gap-2 rounded-2xl border border-zinc-200 bg-white p-2 shadow-sm md:flex-row md:items-center md:gap-2 md:rounded-full md:px-4 md:py-2"
    >
      <DestinationInput
        value={destination}
        onChange={setDestination}
        onFocus={() => {
          setDateOpen(false);
          setGuestOpen(false);
        }}
      />

      <div className="hidden h-9 w-px bg-zinc-200 md:block" />

      <DatePicker
        isOpen={dateOpen}
        onToggle={() => {
          setDateOpen((prev) => !prev);
          setGuestOpen(false);
        }}
        onClose={() => setDateOpen(false)}
        checkIn={checkIn}
        checkOut={checkOut}
        onCheckInChange={setCheckIn}
        onCheckOutChange={setCheckOut}
      />

      <div className="hidden h-9 w-px bg-zinc-200 md:block" />

      <GuestSelector
        isOpen={guestOpen}
        onToggle={() => {
          setGuestOpen((prev) => !prev);
          setDateOpen(false);
        }}
        onClose={() => setGuestOpen(false)}
        counts={guestCounts}
        onChange={(next) => {
          setAdults(next.adults);
          setChildren(next.children);
          setInfants(next.infants);
          setPets(next.pets);
        }}
      />

      <div className="pt-1 md:ml-auto md:pt-0">
        <SearchButton />
      </div>
    </form>
  );
};