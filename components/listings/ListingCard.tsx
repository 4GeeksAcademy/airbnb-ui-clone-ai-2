"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { StarRating } from "@/components/StarRating";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { Listing } from "@/types";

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
          <button
            type="button"
            aria-label={liked ? "Remove from favorites" : "Add to favorites"}
            onClick={(event) => {
              event.preventDefault();
              setLiked((prev) => !prev);
            }}
            className="absolute right-2 top-2 rounded-full bg-white/85 px-2 py-1 text-sm shadow-sm sm:right-3 sm:top-3"
          >
            <Badge
              label="Fav"
              tone={liked ? "brand" : "neutral"}
              size="sm"
              className="border-0"
            />
          </button>
        </div>
      </Link>

      <div className="space-y-1 px-0.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-1 text-base font-semibold text-zinc-900">{listing.title}</h3>
            <p className="text-sm text-zinc-500">{listing.location}</p>
          </div>
          <StarRating value={listing.rating} compact />
        </div>

        <p className="text-sm text-zinc-600">{listing.category}</p>
        <Price amount={listing.pricePerNight} period="night" compact />
      </div>
    </article>
  );
};