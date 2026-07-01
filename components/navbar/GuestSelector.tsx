interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

interface GuestSelectorProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  counts: GuestCounts;
  onChange: (next: GuestCounts) => void;
}

const guestRows: Array<{ key: keyof GuestCounts; label: string }> = [
  { key: "adults", label: "Adults" },
  { key: "children", label: "Children" },
  { key: "infants", label: "Infants" },
  { key: "pets", label: "Pets" },
];

export const GuestSelector = ({ isOpen, onToggle, onClose, counts, onChange }: GuestSelectorProps) => {
  const controlId = "guest-selector-panel";
  const desktopHeadingId = "guest-selector-heading-desktop";
  const mobileHeadingId = "guest-selector-heading-mobile";
  const totalGuests = counts.adults + counts.children + counts.infants + counts.pets;
  const summary = totalGuests > 0 ? `${totalGuests} guest${totalGuests === 1 ? "" : "s"}` : "Add guests";

  const updateCount = (key: keyof GuestCounts, delta: number) => {
    onChange({
      ...counts,
      [key]: Math.max(0, counts[key] + delta),
    });
  };

  return (
    <div className="relative w-full md:w-auto">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={controlId}
        aria-haspopup="dialog"
        onClick={onToggle}
        className="flex w-full flex-col rounded-xl border border-zinc-200 px-3 py-2.5 text-left transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 md:min-w-44 md:rounded-full md:border-transparent md:px-4 md:py-2"
      >
        <span className="text-xs font-semibold text-zinc-900">Guests</span>
        <span className="mt-1 text-sm text-zinc-600" aria-live="polite">
          {summary}
        </span>
      </button>

      <div
        id={controlId}
        role="dialog"
        aria-label="Select guests"
        className={`absolute left-0 top-full z-[80] mt-2 hidden w-80 origin-top rounded-xl border border-zinc-200 bg-white p-4 shadow-lg transition duration-150 md:block ${
          isOpen ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <p id={desktopHeadingId} className="mb-3 text-sm font-semibold text-zinc-900">
          Select guests
        </p>
        <div className="space-y-3">
          {guestRows.map((row) => (
            <div key={row.key} className="flex items-center justify-between rounded-lg px-2 py-1">
              <span className="text-sm font-medium text-zinc-800">{row.label}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={`Decrease ${row.label}`}
                  disabled={counts[row.key] === 0}
                  onClick={() => updateCount(row.key, -1)}
                  className="h-8 w-8 rounded-full border border-zinc-300 text-sm text-zinc-700 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  -
                </button>
                <span className="w-5 text-center text-sm font-medium text-zinc-800">{counts[row.key]}</span>
                <button
                  type="button"
                  aria-label={`Increase ${row.label}`}
                  onClick={() => updateCount(row.key, 1)}
                  className="h-8 w-8 rounded-full border border-zinc-300 text-sm text-zinc-700 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isOpen ? (
        <div
          className="fixed inset-0 z-[80] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby={mobileHeadingId}
        >
          <button
            type="button"
            aria-label="Close guest selector"
            onClick={onClose}
            className="absolute inset-0 bg-black/35"
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-300" />
            <p id={mobileHeadingId} className="mb-4 text-base font-semibold text-zinc-900">
              Who is coming?
            </p>

            <div className="space-y-3">
              {guestRows.map((row) => (
                <div key={row.key} className="flex items-center justify-between rounded-xl px-1 py-2">
                  <span className="text-base font-medium text-zinc-800">{row.label}</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label={`Decrease ${row.label}`}
                      disabled={counts[row.key] === 0}
                      onClick={() => updateCount(row.key, -1)}
                      className="h-10 w-10 rounded-full border border-zinc-300 text-base text-zinc-700 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-base font-medium text-zinc-800">{counts[row.key]}</span>
                    <button
                      type="button"
                      aria-label={`Increase ${row.label}`}
                      onClick={() => updateCount(row.key, 1)}
                      className="h-10 w-10 rounded-full border border-zinc-300 text-base text-zinc-700 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm font-semibold text-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              Done
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};