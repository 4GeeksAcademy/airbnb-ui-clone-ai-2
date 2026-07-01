export interface Host {
  id: string;
  name: string;
  avatarUrl: string;
  isSuperhost: boolean;
  hostingSince: string;
  responseRate: number;
}

export interface Amenity {
  id: string;
  icon: string;
  label: string;
}

export interface Room {
  beds: number;
  bedrooms: number;
  baths: number;
  guests: number;
}

export interface Listing {
  id: string;
  title: string;
  location: string;
  category: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  description: string;
  images: string[];
  host: Host;
  room: Room;
  amenities: Amenity[];
}