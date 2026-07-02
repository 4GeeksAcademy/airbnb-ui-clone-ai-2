"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Listing } from "@/types";

const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="2"
    className="h-4.5 w-4.5"
  >
    <path d="M12 21s-7-4.3-9.4-8c-1.5-2.3-.8-5.7 1.5-7.3 2.1-1.4 4.9-1 6.8 1l1.1 1.1 1.1-1.1c1.9-2 4.8-2.4 6.8-1 2.3 1.6 3 5 1.5 7.3C19 16.7 12 21 12 21Z" />
  </svg>
);

interface ListingCardProps {
  listing: Listing;
  eagerImage?: boolean;
}

export const ListingCard = ({ listing, eagerImage = false }: ListingCardProps) => {
  const [liked, setLiked] = useState(false);

  return (
    <article className="group space-y-2.5 sm:space-y-3">
      <Link href={`/rooms/${listing.id}`} className="block overflow-hidden rounded-2xl">
        <div className="relative">
          <Image
            src={listing.images[0]}
            alt={`${listing.title} preview image`}
            width={900}
            height={700}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            loading={eagerImage ? "eager" : "lazy"}
            priority={eagerImage}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-64"
          />
          <Badge
            label="Guest favorite"
            size="sm"
            className="absolute left-3 top-3 border-white/90 bg-white/90 text-zinc-700"
          />

          <button
            type="button"
            aria-label={liked ? "Remove from favorites" : "Add to favorites"}
            onClick={(event) => {
              event.preventDefault();
              setLiked((prev) => !prev);
            }}
            className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/25 text-white shadow-sm transition hover:bg-black/35"
          >
            <span aria-hidden="true">
              <HeartIcon filled={liked} />
            </span>
          </button>
        </div>
      </Link>

      <div className="space-y-1.5 px-0.5">
        <div className="min-w-0">
          <h3 className="line-clamp-1 text-base font-semibold text-zinc-900">{listing.title}</h3>
          <p className="text-sm text-zinc-500">{listing.location}</p>
        </div>

        <p className="text-[0.94rem] text-zinc-600">{listing.category}</p>
        <div className="flex items-center gap-2 text-sm text-zinc-600">
          <Price amount={listing.pricePerNight * 2} compact className="text-zinc-600" />
          <span>for 2 nights</span>
          <span>·</span>
          <StarRating value={listing.rating} compact />
        </div>
      </div>
    </article>
  );
};