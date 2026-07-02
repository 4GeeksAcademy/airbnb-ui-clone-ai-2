import Link from "next/link";
import { notFound } from "next/navigation";
import { AmenityList } from "@/components/room/AmenityList";
import { BookingCard } from "@/components/room/BookingCard";
import { HostInfo } from "@/components/room/HostInfo";
import { PhotoGallery } from "@/components/room/PhotoGallery";
import { RoomHeader } from "@/components/room/RoomHeader";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getListingById } from "@/lib/listings";

interface RoomPageProps {
  params: Promise<{ id: string }>;
}

const RoomPage = async ({ params }: RoomPageProps) => {
  const { id } = await params;
  const listing = getListingById(id);

  if (!listing) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-6 lg:px-8">
      <Link
        href="/catalog"
        className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
      >
        Back to catalog
      </Link>

      <RoomHeader listing={listing} />

      <PhotoGallery images={listing.images} title={listing.title} />

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
        <div className="space-y-6">
          <HostInfo host={listing.host} room={listing.room} />
          <section className="rounded-2xl border border-zinc-200 p-5">
            <SectionTitle title="About this place" as="h2" className="!block" />
            <p className="mt-2 text-sm leading-6 text-zinc-700">{listing.description}</p>
          </section>
          <AmenityList amenities={listing.amenities} />
        </div>

        <BookingCard pricePerNight={listing.pricePerNight} maxGuests={listing.room.guests} />
      </section>
    </main>
  );
};

export default RoomPage;