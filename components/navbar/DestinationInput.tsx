import { SearchInput } from "@/components/ui/SearchInput";

interface DestinationInputProps {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
}

export const DestinationInput = ({ value, onChange, onFocus }: DestinationInputProps) => {
  return (
    <SearchInput
      id="destination-input"
      label="Destination"
      value={value}
      onFocus={onFocus}
      onChange={onChange}
      placeholder="Search destinations"
      className="md:rounded-full md:border-transparent md:px-4 md:py-2"
    />
  );
};