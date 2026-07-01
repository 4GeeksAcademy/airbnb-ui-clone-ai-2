"use client";

import { useMemo, useState } from "react";

interface BookingCardProps {
  pricePerNight: number;
  maxGuests: number;
}

export const BookingCard = ({ pricePerNight, maxGuests }: BookingCardProps) => {
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(3);

  const fees = useMemo(() => Math.round(pricePerNight * nights * 0.12), [nights, pricePerNight]);
  const total = pricePerNight * nights + fees;

  return (
    <aside className="space-y-4 rounded-2xl border border-zinc-200 p-4 shadow-sm sm:p-5 lg:sticky lg:top-24">
      <div className="flex items-end gap-2">
        <p className="text-2xl font-semibold text-zinc-900">${pricePerNight}</p>
        <p className="pb-1 text-sm text-zinc-600">night</p>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium text-zinc-700">
          Nights
          <input
            type="number"
            min={1}
            max={30}
            value={nights}
            onChange={(event) => setNights(Number(event.target.value || 1))}
            className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </label>

        <label className="block text-sm font-medium text-zinc-700">
          Guests
          <input
            type="number"
            min={1}
            max={maxGuests}
            value={guests}
            onChange={(event) => {
              const value = Number(event.target.value || 1);
              setGuests(Math.min(Math.max(value, 1), maxGuests));
            }}
            className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
          />
        </label>
      </div>

      <button
        type="button"
        className="w-full rounded-xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white hover:bg-rose-600"
      >
        Reserve
      </button>

      <dl className="space-y-2 text-sm text-zinc-700">
        <div className="flex items-center justify-between">
          <dt>
            ${pricePerNight} x {nights} nights
          </dt>
          <dd>${pricePerNight * nights}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt>Service fee</dt>
          <dd>${fees}</dd>
        </div>
        <div className="flex items-center justify-between border-t border-zinc-200 pt-2 font-semibold text-zinc-900">
          <dt>Total before taxes</dt>
          <dd>${total}</dd>
        </div>
      </dl>

      <p className="text-xs text-zinc-500">You will not be charged yet.</p>
    </aside>
  );
};