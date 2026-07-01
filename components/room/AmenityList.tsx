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
  return (
    <section className="space-y-4 rounded-2xl border border-zinc-200 p-5">
      <h2 className="text-lg font-semibold text-zinc-900">What this place offers</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {amenities.map((amenity) => (
          <div key={amenity.id} className="flex items-center gap-3 rounded-xl bg-zinc-50 px-3 py-2">
            <span aria-hidden="true" className="text-lg">
              {amenityIcons[amenity.id] ?? "OK"}
            </span>
            <span className="text-sm font-medium text-zinc-700">{amenity.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};