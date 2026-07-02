"use client";

import { PropertyGallery } from "@/components/ui/PropertyGallery";

interface PhotoGalleryProps {
  images: string[];
  title: string;
}

export const PhotoGallery = ({ images, title }: PhotoGalleryProps) => {
  return <PropertyGallery images={images} title={title} />;
};