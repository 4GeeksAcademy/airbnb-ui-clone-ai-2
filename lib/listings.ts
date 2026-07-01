import { Listing } from "@/types";

const listings: Listing[] = [
  {
    id: "room-1",
    title: "Sunset Loft near the River",
    location: "Austin, Texas",
    category: "Trending",
    pricePerNight: 185,
    rating: 4.92,
    reviewCount: 143,
    description:
      "A bright loft with floor-to-ceiling windows, a chef kitchen, and walkable nightlife.",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    ],
    host: {
      id: "host-1",
      name: "Maya",
      avatarUrl:
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80",
      isSuperhost: true,
      hostingSince: "2018",
      responseRate: 98,
    },
    room: {
      beds: 2,
      bedrooms: 1,
      baths: 1,
      guests: 3,
    },
    amenities: [
      { id: "wifi", icon: "wifi", label: "Fast Wi-Fi" },
      { id: "kitchen", icon: "utensils", label: "Full kitchen" },
      { id: "workspace", icon: "monitor", label: "Dedicated workspace" },
      { id: "ac", icon: "snowflake", label: "Air conditioning" },
    ],
  },
  {
    id: "room-2",
    title: "Oceanview Minimal House",
    location: "Santa Barbara, California",
    category: "Beach",
    pricePerNight: 320,
    rating: 4.87,
    reviewCount: 98,
    description:
      "A calm coastal retreat with soft light, terrace dining, and panoramic ocean views.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-3f5c8f2e7b4f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7f34d6d9307?auto=format&fit=crop&w=1200&q=80",
    ],
    host: {
      id: "host-2",
      name: "Andre",
      avatarUrl:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      isSuperhost: true,
      hostingSince: "2016",
      responseRate: 97,
    },
    room: {
      beds: 3,
      bedrooms: 2,
      baths: 2,
      guests: 5,
    },
    amenities: [
      { id: "pool", icon: "waves", label: "Private pool" },
      { id: "parking", icon: "car", label: "Free parking" },
      { id: "wifi", icon: "wifi", label: "Wi-Fi" },
      { id: "patio", icon: "sun", label: "Sea-view patio" },
    ],
  },
  {
    id: "room-3",
    title: "Cabin in the Pines",
    location: "Bend, Oregon",
    category: "Cabins",
    pricePerNight: 140,
    rating: 4.79,
    reviewCount: 210,
    description:
      "Wood-forward mountain cabin with fireplace, deck, and stargazing from the hot tub.",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
    ],
    host: {
      id: "host-3",
      name: "Lena",
      avatarUrl:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      isSuperhost: false,
      hostingSince: "2020",
      responseRate: 95,
    },
    room: {
      beds: 2,
      bedrooms: 2,
      baths: 1,
      guests: 4,
    },
    amenities: [
      { id: "fireplace", icon: "flame", label: "Fireplace" },
      { id: "hot-tub", icon: "droplets", label: "Hot tub" },
      { id: "kitchen", icon: "utensils", label: "Kitchen" },
      { id: "pets", icon: "paw", label: "Pet friendly" },
    ],
  },
  {
    id: "room-4",
    title: "City Nest with Skyline View",
    location: "Chicago, Illinois",
    category: "City",
    pricePerNight: 210,
    rating: 4.83,
    reviewCount: 124,
    description:
      "Modern apartment in the heart of downtown with skyline views and rooftop access.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185009-5bf9f2849488?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617104551722-3b2d5136642c?auto=format&fit=crop&w=1200&q=80",
    ],
    host: {
      id: "host-4",
      name: "Chris",
      avatarUrl:
        "https://images.unsplash.com/photo-1545996124-0501ebae84d0?auto=format&fit=crop&w=200&q=80",
      isSuperhost: true,
      hostingSince: "2017",
      responseRate: 99,
    },
    room: {
      beds: 1,
      bedrooms: 1,
      baths: 1,
      guests: 2,
    },
    amenities: [
      { id: "gym", icon: "dumbbell", label: "Building gym" },
      { id: "wifi", icon: "wifi", label: "High-speed Wi-Fi" },
      { id: "elevator", icon: "building", label: "Elevator" },
      { id: "washer", icon: "shirt", label: "Washer" },
    ],
  },
  {
    id: "room-5",
    title: "Desert Adobe Escape",
    location: "Santa Fe, New Mexico",
    category: "Design",
    pricePerNight: 260,
    rating: 4.95,
    reviewCount: 76,
    description:
      "Textured adobe home with curated interiors, courtyard fire pit, and mountain sunsets.",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688960-e095ff83135f?auto=format&fit=crop&w=1200&q=80",
    ],
    host: {
      id: "host-5",
      name: "Nora",
      avatarUrl:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80",
      isSuperhost: false,
      hostingSince: "2021",
      responseRate: 94,
    },
    room: {
      beds: 2,
      bedrooms: 2,
      baths: 2,
      guests: 4,
    },
    amenities: [
      { id: "fire-pit", icon: "flame", label: "Fire pit" },
      { id: "kitchen", icon: "utensils", label: "Chef kitchen" },
      { id: "wifi", icon: "wifi", label: "Wi-Fi" },
      { id: "ac", icon: "snowflake", label: "A/C" },
    ],
  },
  {
    id: "room-6",
    title: "Lake House with Private Dock",
    location: "Madison, Wisconsin",
    category: "Lakes",
    pricePerNight: 295,
    rating: 4.89,
    reviewCount: 111,
    description:
      "Spacious lakefront retreat with canoe access, morning mist views, and cozy evenings.",
    images: [
      "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607688960-e095ff83135f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1200&q=80",
    ],
    host: {
      id: "host-6",
      name: "Priya",
      avatarUrl:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=200&q=80",
      isSuperhost: true,
      hostingSince: "2015",
      responseRate: 99,
    },
    room: {
      beds: 4,
      bedrooms: 3,
      baths: 2,
      guests: 7,
    },
    amenities: [
      { id: "kayak", icon: "ship-wheel", label: "Kayak access" },
      { id: "bbq", icon: "flame", label: "BBQ grill" },
      { id: "parking", icon: "car", label: "Driveway parking" },
      { id: "wifi", icon: "wifi", label: "Wi-Fi" },
    ],
  },
];

export type SortOrder = "price-asc" | "price-desc";

export const getAllListings = (): Listing[] => listings;

export const getListingById = (id: string): Listing | undefined =>
  listings.find((listing) => listing.id === id);

export const getCategories = (): string[] => {
  const categories = new Set<string>();

  listings.forEach((listing) => {
    categories.add(listing.category);
  });

  return ["All", ...Array.from(categories)];
};

export const sortListings = (
  data: Listing[],
  order: SortOrder,
): Listing[] => {
  return [...data].sort((a, b) => {
    if (order === "price-asc") {
      return a.pricePerNight - b.pricePerNight;
    }

    return b.pricePerNight - a.pricePerNight;
  });
};