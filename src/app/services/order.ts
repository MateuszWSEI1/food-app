import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import {
  CartItem,
  CheckoutCustomerData,
  Order,
  OrderStatus
} from '../models/order.model';
import { Restaurant } from '../models/restaurant.model';
import { AsyncStatus } from '../components/async-state-box/async-state-box';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private http = inject(HttpClient);

  readonly allStatuses: OrderStatus[] = [
    'Nowe',
    'Przyjęte',
    'W przygotowaniu',
    'Gotowe',
    'W dostawie',
    'Dostarczone',
    'Anulowane'
  ];

  orders = signal<Order[]>([]);
  ordersStatus = signal<AsyncStatus>('loading');

  async loadOrders(): Promise<void> {
    this.ordersStatus.set('loading');
    try {
      const data = await firstValueFrom(this.http.get<Order[]>('/api/orders'));
      this.orders.set(data);
      this.ordersStatus.set(data.length === 0 ? 'empty' : 'success');
    } catch {
      this.ordersStatus.set('error');
    }
  }

  // POST /api/orders
  async createOrder(params: {
    userId: string;
    restaurant: Restaurant;
    items: CartItem[];
    itemsTotal: number;
    deliveryFee: number;
    totalAmount: number;
    customerData: CheckoutCustomerData;
  }): Promise<Order> {
    const now = new Date();
    const formattedDate = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;

    const payload: Order = {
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

    const created = await firstValueFrom(this.http.post<Order>('/api/orders', payload));
    this.orders.update((list) => [created, ...list]);
    this.ordersStatus.set('success');
    return created;
  }

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
    const updated = await firstValueFrom(
      this.http.patch<Order>(`/api/orders/${orderId}`, { status })
    );
    this.orders.update((list) =>
      list.map((o) => (o.id === orderId ? updated : o))
    );
  }
}