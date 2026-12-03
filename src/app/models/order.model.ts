import { Product } from './restaurant.model';

export type OrderStatus =
  | 'Nowe'
  | 'Przyjęte'
  | 'W przygotowaniu'
  | 'Gotowe'
  | 'W dostawie'
  | 'Dostarczone'
  | 'Anulowane';

export type PaymentMethod = 'BLIK' | 'Karta płatnicza' | 'Gotówka przy odbiorze';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutCustomerData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  buildingNumber: string;
  apartmentNumber?: string;
  postalCode: string;
  city: string;
  paymentMethod: PaymentMethod;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: number;
  restaurantName: string;
  items: CartItem[];
  itemsTotal: number;
  deliveryFee: number;
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  customerData: CheckoutCustomerData;
}