export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface ClothingItem {
  id: string;
  user_id: string;
  name: string;
  category: ClothingCategory;
  colors: string[];
  season: Season[];
  style: string[];
  image_url: string;
  created_at: string;
}

export interface Outfit {
  id: string;
  user_id: string;
  name: string;
  items: string[]; // ClothingItem ids
  is_favorite: boolean;
  occasion?: string;
  created_at: string;
}

export interface OutfitCalendarEntry {
  id: string;
  user_id: string;
  outfit_id: string;
  date: string;
  note?: string;
}

export type ClothingCategory =
  | 'tops'
  | 'bottoms'
  | 'dresses'
  | 'outerwear'
  | 'shoes'
  | 'bags'
  | 'accessories';

export type Season = 'spring' | 'summer' | 'fall' | 'winter';
