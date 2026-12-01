export enum CuisineType {
  Italian = 'Italian',
  Polish = 'Polish',
  Chinese = 'Chinese',
  Thai = 'Thai',
  American = 'American'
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