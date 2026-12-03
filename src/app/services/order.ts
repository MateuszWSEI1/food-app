import { Injectable, signal } from '@angular/core';
import {
  CartItem,
  CheckoutCustomerData,
  Order,
  OrderStatus
} from '../models/order.model';
import { Restaurant } from '../models/restaurant.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  readonly allStatuses: OrderStatus[] = [
    'Nowe',
    'Przyjęte',
    'W przygotowaniu',
    'Gotowe',
    'W dostawie',
    'Dostarczone',
    'Anulowane'
  ];

  orders = signal<Order[]>([
    {
      id: 'ORD-1001',
      userId: 'u-cust-1',
      restaurantId: 1,
      restaurantName: 'Burger House',
      items: [
        {
          product: {
            id: 1001,
            name: 'Classic Burger',
            description: 'Wołowina 200g, sałata, pomidor, pikle, autorski sos.',
            price: 32.0,
            isAvailable: true
          },
          quantity: 2
        }
      ],
      itemsTotal: 64.0,
      deliveryFee: 8.0,
      totalAmount: 72.0,
      status: 'W przygotowaniu',
      createdAt: '2026-04-10 18:30',
      customerData: {
        firstName: 'Jan',
        lastName: 'Kowalski',
        email: 'jan@kowalski.pl',
        phone: '600 700 800',
        street: 'ul. Kwiatowa',
        buildingNumber: '10',
        apartmentNumber: '4',
        postalCode: '30-001',
        city: 'Kraków',
        paymentMethod: 'BLIK'
      }
    }
  ]);

  createOrder(params: {
    userId: string;
    restaurant: Restaurant;
    items: CartItem[];
    itemsTotal: number;
    deliveryFee: number;
    totalAmount: number;
    customerData: CheckoutCustomerData;
  }): Order {
    const now = new Date();
    const formattedDate = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;

    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: params.userId,
      restaurantId: params.restaurant.id,
      restaurantName: params.restaurant.name,
      items: params.items.map((i) => ({ ...i })),
      itemsTotal: params.itemsTotal,
      deliveryFee: params.deliveryFee,
      totalAmount: params.totalAmount,
      status: 'Nowe',
      createdAt: formattedDate,
      customerData: { ...params.customerData }
    };

    this.orders.update((list) => [newOrder, ...list]);
    return newOrder;
  }

  updateOrderStatus(orderId: string, status: OrderStatus): void {
    this.orders.update((list) =>
      list.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  }
}