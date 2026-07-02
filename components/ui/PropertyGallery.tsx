"use client";

import Image from "next/image";
import { useState } from "react";

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export const PropertyGallery = ({ images, title }: PropertyGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const previous = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  const next = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  return (
    <section className="space-y-3">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src={images[activeIndex]}
          alt={`${title} photo ${activeIndex + 1}`}
          width={1400}
          height={900}
          sizes="100vw"
          className="h-[15.5rem] w-full object-cover sm:h-[24rem] lg:h-[28rem]"
        />

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/60 to-transparent px-3 py-3 sm:px-4 sm:py-4">
          <span className="text-xs font-medium text-white sm:text-sm">
            {activeIndex + 1} / {images.length}
          </span>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={previous}
              className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-800 sm:px-3 sm:text-sm"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={next}
              className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-zinc-800 sm:px-3 sm:text-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-xl border ${
              activeIndex === index ? "border-rose-500" : "border-transparent"
            }`}
            aria-label={`Show photo ${index + 1}`}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${index + 1}`}
              width={220}
              height={120}
              sizes="(max-width: 640px) 33vw, 20vw"
              className="h-14 w-full object-cover sm:h-16"
            />
          </button>
        ))}
      </div>
    </section>
  );
};