import { FilterChip } from "@/components/ui/FilterChip";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categoryIcons: Record<string, string> = {
  All: "ALL",
  Trending: "HOT",
  Beach: "SEA",
  Cabins: "PIN",
  City: "CTY",
  Design: "ART",
  Lakes: "LAK",
};

export const CategoryFilter = ({
  categories,
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) => {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
      {categories.map((category) => {
        const isActive = category === activeCategory;
        const icon = categoryIcons[category] ?? "HME";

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