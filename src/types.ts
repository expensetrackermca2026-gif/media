export interface Product {
  id: string;
  uniqueId?: string;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  perDay?: boolean;
  image: string;
  description: string;
  specs?: string[];
  rating: number;
  popular?: boolean;
}

export interface Service {
  id: string;
  uniqueId?: string;
  title: string;
  description: string;
  iconName: string;
  tagline: string;
  features: string[];
  bannerImage: string;
}

export interface ShowreelItem {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  duration: string;
  aspectRatio: string;
  thumbnail: string;
  videoUrl?: string; // Standard public free-tier stock cinematic videos
  metric: string;
}

export interface StudioRoom {
  id: string;
  name: string;
  description: string;
  pricePerHour: number;
  image: string;
  specs: string[];
  features: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  rentalDays?: number; // default to 1 day if rental
}

export interface CinematicAction {
  title: string;
  timestamp: string;
  description: string;
}

export interface CinematicTreatment {
  title: string;
  concept: string;
  style: string;
  colors: string[];
  lighting: string;
  audioVibe: string;
  recommendedEquipment: string[];
  scenes: {
    number: number;
    shotType: string;
    description: string;
    vibe: string;
  }[];
}
