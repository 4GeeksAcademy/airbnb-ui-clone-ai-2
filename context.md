# StayFinder Context

## Interface Description
StayFinder is a mobile-first vacation rental browsing interface inspired by Airbnb patterns. The product focuses on quick discovery, visual trust signals (photos, ratings), and a lightweight booking summary experience without backend persistence.

The interface emphasizes:
- Fast listing discovery through search + category filters.
- Simple catalog sorting and a map-like visual context.
- A detail page with all decision-making information grouped into clear sections.

## User
The primary user is a traveler comparing short-term stays, usually on a mobile device first (375px baseline), then desktop.

User goals:
- Find options quickly by location/topic.
- Compare prices and ratings.
- Inspect photos, amenities, and host credibility.
- Estimate booking totals before reserving.

## Routes and Purpose
- `/`: Home route with search, category filter, and listing grid.
- `/catalog`: Catalog route with sortable results and static map placeholder.
- `/rooms/[id]`: Room detail route with gallery navigation, host info, amenities, and booking card.

## Component Breakdown
Shared components:
- `Navbar`: Global top navigation used across all routes.
- `StarRating`: Reusable star + value display.
- `Spinner`: Loading indicator.

Listing components:
- `ListingCard`: Image, location, price/night, rating, local heart toggle, link to room detail.
- `ListingGrid`: Responsive wrapper that reuses `ListingCard`.
- `CategoryFilter`: Horizontal tab list for live category filtering.

Catalog components:
- `SortControl`: Price sort dropdown.
- `MapPlaceholder`: Static gray map panel with coral pins.

Room detail components:
- `RoomHeader`: Title, location, rating summary.
- `PhotoGallery`: Hero image with next/prev and thumbnails.
- `HostInfo`: Avatar and host metadata.
- `AmenityList`: Amenity icon + label grid.
- `BookingCard`: Sticky booking summary with local guest/night controls.

## Vision-to-Spec Notes (Derived from Evaluation Screenshot)
- Project scaffold uses Next.js 16 + TypeScript + Tailwind CSS + App Router.
- Internal navigation uses Next `Link` between routes.
- Layout is mobile-first with responsive breakpoints after 375px baseline.
- `ListingCard` is reused in both Home and Catalog.
- `useState` appears in multiple distinct interactions: search query, active category, sort order, guest counter, gallery index, and local heart state.
- `useEffect` simulates loading on Home and Catalog with visible `Spinner`.
- Room detail includes required sections: photo gallery navigation, listing header, host info, amenities, booking card.
- Components are split into individual files and implemented as functional `const` components.
- TypeScript interfaces define main data shapes (listing, room, host, amenity).
- Styling uses Tailwind utilities only; no inline style objects.

## Photo-Based Component Specification And Evaluation (2026-07-02)

Reference used: provided screenshot of Airbnb desktop home UI.

### 1) Top Header Shell
Specification:
- Full-width sticky header with white background and subtle bottom border.
- Left: brand/logo.
- Center: category tab rail with icon + label tabs (All, Homes, Experiences, Services).
- Right: host CTA plus two circular icon buttons.

Evaluation against current code:
- Pass: sticky header, border, 3-zone layout pattern exists in [components/Navbar.tsx](components/Navbar.tsx).
- Partial: right-side menu actions are implemented differently in [components/navbar/ProfileMenu.tsx](components/navbar/ProfileMenu.tsx).
- Gap: center category icon tabs are not part of the global header in [components/Navbar.tsx](components/Navbar.tsx).

### 2) Pill Search Bar (Primary Hero Control)
Specification:
- Single large rounded search container with 3 text segments:
	Where (Search destinations), When (Add dates), Who (Add guests).
- Segment dividers between blocks.
- Coral search action button at far right.

Evaluation against current code:
- Pass: segmented structure with destination/date/guest and right search action in [components/navbar/SearchBar.tsx](components/navbar/SearchBar.tsx).
- Pass: outside click + Esc close behavior for overlays in [components/navbar/SearchBar.tsx](components/navbar/SearchBar.tsx).
- Partial: visual copy and spacing are close but not a strict pixel replica.

### 3) Discovery Section Header
Specification:
- Section title like "Popular homes in Orlando".
- Inline forward arrow control near title.
- Right-side carousel navigation arrows for list scrolling.

Evaluation against current code:
- Gap: home route currently starts with a generic search/filter hero and grid, not screenshot-specific section framing in [app/page.tsx](app/page.tsx).

### 4) Horizontal Listing Carousel
Specification:
- Single-row horizontal card rail showing 6-8 cards at desktop width.
- Cards include rounded image, "Guest favorite" badge, top-right heart icon, title, and compact price/rating line.

Evaluation against current code:
- Partial: card internals (image/title/rating/price/favorite state) are implemented in [components/listings/ListingCard.tsx](components/listings/ListingCard.tsx).
- Gap: rail behavior is not horizontal-carousel style; current layout is responsive grid in [components/listings/ListingGrid.tsx](components/listings/ListingGrid.tsx).
- Gap: card badge text differs ("Fav" vs "Guest favorite") in [components/listings/ListingCard.tsx](components/listings/ListingCard.tsx).

### 5) Visual Token Targets From Screenshot
Specification targets:
- Corner radius: very rounded pills for nav/search controls, large rounded media cards.
- Color accents: neutral gray UI with coral/red primary action.
- Density: compact metadata text under cards.
- Motion: subtle hover/active transitions only.

Evaluation against current code:
- Pass: token direction is mostly aligned (rounded, neutral palette, coral accents).
- Partial: some controls use textual placeholders/icons that diverge from screenshot realism.

## Component Contract Checklist (For Future Matching)
Use this checklist before final UI acceptance.

- HeaderCluster
	- Props: `tabs`, `activeTab`, `onTabChange`, `onHostClick`, `onMenuClick`.
	- Must render left/center/right slots and support desktop collapse behavior.

- SearchPillBar
	- Props: `destination`, `checkIn`, `checkOut`, `guests`, `onSubmit`.
	- Must keep segment dividers and right-aligned search action.

- SectionRailHeader
	- Props: `title`, `subtitle?`, `onNext`, `onPrev`.
	- Must render title with local forward affordance and right rail controls.

- ListingRail
	- Props: `items`, `onFavoriteToggle`, `onCardClick`.
	- Must support horizontal overflow and snap/scroll controls on desktop.

- ListingCard
	- Props: `title`, `location`, `image`, `isFavorite`, `isGuestFavorite`, `priceLine`, `rating`.
	- Must render guest-favorite badge and heart affordance over media.

## Current Match Summary
- Structural match to screenshot: Medium.
- Behavior match for search interactions: High.
- Visual parity for desktop hero/listing rail composition: Medium-Low.
- Reusability/readiness of component architecture: High.