export enum CuisineType {
  Burger = 'Burger',
  Pizza = 'Pizza',
  Sushi = 'Sushi',
  Azja = 'Azja',
  Wlochy = 'Włochy',
  Polska = 'Polska debeściak',
  Dietetyczna = 'Dietetyczna'
}

export interface Restaurant {
  id: number;
  name: string;
  description: string;
  cuisine: CuisineType;
  imageUrl?: string;
  rating: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  deliveryFee: number;
  minimumOrderValue: number;
  address: string;
  isActive: boolean;
}