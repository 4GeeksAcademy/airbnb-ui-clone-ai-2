interface SearchButtonProps {
  disabled?: boolean;
}

export const SearchButton = ({ disabled = false }: SearchButtonProps) => {
  return (
    <button
      type="submit"
      disabled={disabled}
      aria-label="Search stays"
      className="inline-flex h-11 w-11 items-center justify-center self-end rounded-full bg-rose-500 text-white transition hover:scale-105 hover:bg-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 disabled:cursor-not-allowed disabled:opacity-50 md:h-14 md:w-14 md:self-auto"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 md:h-5.5 md:w-5.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.65" y2="16.65" />
      </svg>
    </button>
  );
};