interface AmenityItem {
  id: string;
  label: string;
  icon?: string;
}

interface AmenitiesGridProps {
  amenities: AmenityItem[];
}

export const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {amenities.map((amenity) => (
        <div key={amenity.id} className="flex items-center gap-3 rounded-xl bg-zinc-50 px-3 py-2">
          <span aria-hidden="true" className="text-lg">
            {amenity.icon ?? "OK"}
          </span>
          <span className="text-sm font-medium text-zinc-700">{amenity.label}</span>
        </div>
      ))}
    </div>
  );
};