import { AmenitiesGrid } from "@/components/ui/AmenitiesGrid";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Amenity } from "@/types";

interface AmenityListProps {
  amenities: Amenity[];
}

const amenityIcons: Record<string, string> = {
  wifi: "WIFI",
  kitchen: "KIT",
  workspace: "WORK",
  ac: "AC",
  pool: "POOL",
  parking: "PARK",
  patio: "PATIO",
  fireplace: "FIRE",
  "hot-tub": "TUB",
  pets: "PETS",
  gym: "GYM",
  elevator: "LIFT",
  washer: "WASH",
  "fire-pit": "PIT",
  kayak: "KAYAK",
  bbq: "BBQ",
};

export const AmenityList = ({ amenities }: AmenityListProps) => {
  const mappedAmenities = amenities.map((amenity) => ({
    id: amenity.id,
    label: amenity.label,
    icon: amenityIcons[amenity.id] ?? "OK",
  }));

  return (
    <section className="space-y-4 rounded-2xl border border-zinc-200 p-5">
      <SectionTitle title="What this place offers" as="h2" className="block" />
      <AmenitiesGrid amenities={mappedAmenities} />
    </section>
  );
};