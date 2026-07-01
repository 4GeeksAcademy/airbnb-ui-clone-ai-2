# StayFinder

StayFinder is an Airbnb-style interface built with Next.js 16 App Router, TypeScript, and Tailwind CSS.

## Stack

- Next.js 16
- TypeScript (strict mode)
- Tailwind CSS
- App Router

## Routes

- /: Home with search, category filter, and listing grid
- /catalog: Catalog with sort control, listing grid, and static map placeholder
- /rooms/[id]: Room detail page with gallery, host info, amenities, and booking card

## Key Requirements Implemented

- Shared Navbar across all routes
- Reusable ListingCard on Home and Catalog
- useState in multiple interactions (search, category, sort, favorites, guests, gallery index)
- useEffect loading simulation on Home and Catalog with visible spinner
- Functional components with one file per component responsibility
- Link-based internal navigation
- Tailwind utility classes for styling
- Main data interfaces in TypeScript

See project context and spec mapping in context.md.

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run lint
npm run build
```
