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
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
            }`}
          >
            <span aria-hidden="true">{icon}</span>
            <span>{category}</span>
          </button>
        );
      })}
    </div>
  );
};