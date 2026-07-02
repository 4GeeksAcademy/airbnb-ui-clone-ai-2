interface SearchInputProps {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  type?: "text" | "search";
  className?: string;
}

export const SearchInput = ({
  id,
  label,
  value,
  placeholder,
  onChange,
  onFocus,
  type = "text",
  className = "",
}: SearchInputProps) => {
  return (
    <div className={`flex w-full flex-col rounded-xl border border-zinc-200 px-3 py-2.5 ${className}`}>
      <label htmlFor={id} className="text-xs font-semibold text-zinc-900">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onFocus={onFocus}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full bg-transparent text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
      />
    </div>
  );
};