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