interface DestinationInputProps {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
}

export const DestinationInput = ({ value, onChange, onFocus }: DestinationInputProps) => {
  return (
    <div className="flex w-full flex-col rounded-xl border border-zinc-200 px-3 py-2.5 md:rounded-full md:border-transparent md:px-4 md:py-2">
      <label htmlFor="destination-input" className="text-xs font-semibold text-zinc-900">
        Destination
      </label>
      <input
        id="destination-input"
        type="text"
        value={value}
        onFocus={onFocus}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search destinations"
        className="mt-1 w-full bg-transparent text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
      />
    </div>
  );
};