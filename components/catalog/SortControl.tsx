import { SortOrder } from "@/lib/listings";

interface SortControlProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

export const SortControl = ({ value, onChange }: SortControlProps) => {
  return (
    <label className="inline-flex w-full items-center justify-between gap-2 text-sm font-medium text-zinc-700 sm:w-auto sm:justify-start">
      Sort by
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as SortOrder)}
        className="w-44 rounded-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-rose-200 transition focus:ring-2"
      >
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </label>
  );
};