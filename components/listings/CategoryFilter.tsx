import { ReactNode } from "react";
import { FilterChip } from "@/components/ui/FilterChip";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  className?: string;
}

const iconClassName = "h-5 w-5";

const GlobeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9" />
    <path d="M12 3c-2.4 2.6-3.6 5.6-3.6 9s1.2 6.4 3.6 9" />
  </svg>
);

const FireIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M12 3.5c2.7 2.1 4.4 5.1 4.4 8.2A4.4 4.4 0 0 1 12 16a4.2 4.2 0 0 1-4.4-4.2c0-1.6.7-3.2 2.1-4.8.6 1.2 1.2 1.8 2.3 2.5 0-2.3.1-3.9 0-6Z" />
    <path d="M7 17.2A5.3 5.3 0 0 0 12 21a5.2 5.2 0 0 0 5-3.8" />
  </svg>
);

const WaveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M2.5 13.5c1.8 0 1.8-2 3.6-2s1.8 2 3.6 2 1.8-2 3.6-2 1.8 2 3.6 2 1.8-2 3.6-2" />
    <path d="M2.5 17.5c1.8 0 1.8-2 3.6-2s1.8 2 3.6 2 1.8-2 3.6-2 1.8 2 3.6 2 1.8-2 3.6-2" />
  </svg>
);

const CabinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M4 11.5 12 5l8 6.5" />
    <path d="M6.5 10.5V20h11V10.5" />
    <path d="M10 20v-5h4v5" />
  </svg>
);

const BuildingIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M4.5 20V6.5h9V20" />
    <path d="M13.5 20v-9h6V20" />
    <path d="M7.5 9.5h2" />
    <path d="M7.5 12.5h2" />
    <path d="M7.5 15.5h2" />
  </svg>
);

const PaletteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M12 4a8 8 0 0 0 0 16h1.8a2.2 2.2 0 0 0 0-4.4H12a1.6 1.6 0 0 1-1.6-1.6A1.6 1.6 0 0 1 12 12h5.5A2.5 2.5 0 0 0 20 9.5 5.5 5.5 0 0 0 12 4Z" />
    <circle cx="7.7" cy="10" r=".8" fill="currentColor" />
    <circle cx="9.6" cy="7.7" r=".8" fill="currentColor" />
    <circle cx="12.6" cy="7" r=".8" fill="currentColor" />
  </svg>
);

const LakeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
    <path d="M4.5 7.5h15" />
    <path d="M6 12.5c1.3 0 1.3 1.6 2.6 1.6s1.3-1.6 2.6-1.6 1.3 1.6 2.6 1.6 1.3-1.6 2.6-1.6" />
    <path d="M6 16.5c1.3 0 1.3 1.6 2.6 1.6s1.3-1.6 2.6-1.6 1.3 1.6 2.6 1.6 1.3-1.6 2.6-1.6" />
  </svg>
);

const categoryIcons: Record<string, ReactNode> = {
  All: <GlobeIcon />,
  Trending: <FireIcon />,
  Beach: <WaveIcon />,
  Cabins: <CabinIcon />,
  City: <BuildingIcon />,
  Design: <PaletteIcon />,
  Lakes: <LakeIcon />,
};

export const CategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
  className = "",
}: CategoryFilterProps) => {
  return (
    <div className={`no-scrollbar -mx-4 flex gap-5 overflow-x-auto border-b border-zinc-200 px-4 pb-2 sm:mx-0 sm:px-0 ${className}`}>
      {categories.map((category) => {
        const isActive = category === activeCategory;
        const icon = categoryIcons[category] ?? <GlobeIcon />;

        return (
          <FilterChip
            key={category}
            label={category}
            icon={icon}
            active={isActive}
            onClick={() => onCategoryChange(category)}
          />
        );
      })}
    </div>
  );
};