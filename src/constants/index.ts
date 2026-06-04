import { ClothingCategory } from '../types';

export const CLOTHING_CATEGORIES: { label: string; value: ClothingCategory }[] = [
  { label: 'Tops', value: 'tops' },
  { label: 'Bottoms', value: 'bottoms' },
  { label: 'Dresses', value: 'dresses' },
  { label: 'Outerwear', value: 'outerwear' },
  { label: 'Shoes', value: 'shoes' },
  { label: 'Bags', value: 'bags' },
  { label: 'Accessories', value: 'accessories' },
];

export const SEASONS = ['spring', 'summer', 'fall', 'winter'] as const;

export const COLORS = {
  primary: '#C9A96E',
  background: '#FAFAFA',
  surface: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#888888',
  border: '#E8E8E8',
  error: '#E53E3E',
  success: '#38A169',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
};
