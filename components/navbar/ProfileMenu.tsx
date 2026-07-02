"use client";

import { KeyboardEvent as ReactKeyboardEvent, ReactNode, useEffect, useId, useRef, useState } from "react";

const topItems = ["Sign Up", "Log In"];
const bottomItems = ["Help Center", "Trips", "Wishlists", "Become a Host", "Account Settings"];

interface ProfileMenuProps {
  icon?: ReactNode;
  compact?: boolean;
}

export const ProfileMenu = ({ icon, compact = false }: ProfileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  };

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideTrigger = triggerRef.current?.contains(target);
      const isInsidePanel = panelRef.current?.contains(target);
      const isInsideSheet = sheetRef.current?.contains(target);

      if (!isInsideTrigger && !isInsidePanel && !isInsideSheet) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const firstDesktopItem = panelRef.current?.querySelector<HTMLButtonElement>("button[role='menuitem']");
    const firstMobileItem = sheetRef.current?.querySelector<HTMLButtonElement>("button[role='menuitem']");
    const firstItem = firstDesktopItem ?? firstMobileItem;

    firstItem?.focus();
  }, [isOpen]);

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const menuRoot = event.currentTarget;
    const items = Array.from(menuRoot.querySelectorAll<HTMLButtonElement>("button[role='menuitem']"));

    if (items.length === 0) {
      return;
    }

    const currentIndex = items.findIndex((item) => item === document.activeElement);

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
      items[nextIndex].focus();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex = currentIndex < 0 ? items.length - 1 : (currentIndex - 1 + items.length) % items.length;
      items[nextIndex].focus();
    }

    if (event.key === "Home") {
      event.preventDefault();
      items[0].focus();
    }

    if (event.key === "End") {
      event.preventDefault();
      items[items.length - 1].focus();
    }
  };

  const renderMenuItems = (items: string[]) => {
    return items.map((item) => (
      <button
        key={item}
        type="button"
        role="menuitem"
        onClick={() => closeMenu(true)}
        className="w-full cursor-pointer rounded-lg px-3 py-2 text-left text-sm text-zinc-700 transition hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
      >
        {item}
      </button>
    ));
  };

  return (
    <div className="relative z-[90]">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-haspopup="menu"
        aria-label="Open profile menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
          compact ? "h-10 w-10 justify-center border-0 bg-zinc-100 px-0 py-0" : ""
        }`}
      >
        <span className="text-base" aria-hidden="true">{icon ?? "|||"}</span>
        <span className="sr-only">Menu</span>
        {!compact ? <span className="text-xs text-zinc-600 sm:hidden">Profile</span> : null}
        {!compact ? (
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700">
            U
          </span>
        ) : null}
      </button>

      <div
        id={menuId}
        ref={panelRef}
        role="menu"
        onKeyDown={handleMenuKeyDown}
        className={`absolute right-0 top-full z-[90] mt-2 hidden w-64 origin-top-right rounded-xl border border-zinc-200 bg-white p-2 shadow-lg transition duration-150 md:block ${
          isOpen ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"
        }`}
      >
        <div className="space-y-1">{renderMenuItems(topItems)}</div>
        <div className="my-2 border-t border-zinc-200" />
        <div className="space-y-1">{renderMenuItems(bottomItems)}</div>
      </div>

      {isOpen ? (
        <div className="fixed inset-0 z-[95] md:hidden" role="dialog" aria-modal="true" aria-label="Profile menu">
          <button
            type="button"
            aria-label="Close profile menu"
            onClick={() => closeMenu()}
            className="absolute inset-0 bg-black/35"
          />

          <div
            ref={sheetRef}
            onKeyDown={handleMenuKeyDown}
            className="absolute inset-x-0 bottom-0 rounded-t-3xl border border-zinc-200 bg-white p-4 shadow-2xl"
          >
            <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-zinc-300" />
            <div className="space-y-1">{renderMenuItems(topItems)}</div>
            <div className="my-2 border-t border-zinc-200" />
            <div className="space-y-1">{renderMenuItems(bottomItems)}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
};