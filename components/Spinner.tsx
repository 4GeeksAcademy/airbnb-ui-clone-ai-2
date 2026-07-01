export const Spinner = () => {
  return (
    <div className="flex items-center justify-center py-12" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-rose-500" />
      <span className="sr-only">Loading content</span>
    </div>
  );
};