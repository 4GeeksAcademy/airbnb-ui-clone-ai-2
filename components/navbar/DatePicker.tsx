import { useEffect } from "react";

interface DatePickerProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  checkIn: string;
  checkOut: string;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
}

export const DatePicker = ({
  isOpen,
  onToggle,
  onClose,
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
}: DatePickerProps) => {
  const controlId = "date-picker-panel";
  const desktopHeadingId = "date-picker-heading-desktop";
  const mobileHeadingId = "date-picker-heading-mobile";
  const checkInId = "check-in-date";
  const checkOutId = "check-out-date";
  const summary = checkIn && checkOut ? `${checkIn} - ${checkOut}` : "Add dates";

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    if (checkIn && checkOut) {
      onClose();
    }
  }, [checkIn, checkOut, isOpen, onClose]);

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
        <span className="text-xs font-semibold text-zinc-900">Dates</span>
        <span className="mt-1 text-sm text-zinc-600">{summary}</span>
      </button>

      <div
        id={controlId}
        role="dialog"
        aria-labelledby={desktopHeadingId}
        className={`absolute left-0 top-full z-[80] mt-2 hidden w-80 origin-top rounded-xl border border-zinc-200 bg-white p-4 shadow-lg transition duration-150 md:block ${
          isOpen ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <p id={desktopHeadingId} className="mb-3 text-sm font-semibold text-zinc-900">
          Choose check-in and check-out dates
        </p>

        <label htmlFor={checkInId} className="mb-3 block text-sm font-medium text-zinc-700">
          Check-in
          <input
            id={checkInId}
            name="checkIn"
            type="date"
            value={checkIn}
            onChange={(event) => onCheckInChange(event.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          />
        </label>

        <label htmlFor={checkOutId} className="block text-sm font-medium text-zinc-700">
          Check-out
          <input
            id={checkOutId}
            name="checkOut"
            type="date"
            min={checkIn || undefined}
            value={checkOut}
            onChange={(event) => onCheckOutChange(event.target.value)}
            className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          />
        </label>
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
            aria-label="Close date picker"
            onClick={onClose}
            className="absolute inset-0 bg-black/35"
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-zinc-300" />
            <p id={mobileHeadingId} className="mb-4 text-base font-semibold text-zinc-900">
              Select your dates
            </p>

            <label htmlFor={`${checkInId}-mobile`} className="mb-3 block text-sm font-medium text-zinc-700">
              Check-in
              <input
                id={`${checkInId}-mobile`}
                name="checkInMobile"
                type="date"
                value={checkIn}
                onChange={(event) => onCheckInChange(event.target.value)}
                className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
              />
            </label>

            <label htmlFor={`${checkOutId}-mobile`} className="block text-sm font-medium text-zinc-700">
              Check-out
              <input
                id={`${checkOutId}-mobile`}
                name="checkOutMobile"
                type="date"
                min={checkIn || undefined}
                value={checkOut}
                onChange={(event) => onCheckOutChange(event.target.value)}
                className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
              />
            </label>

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