import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order';
import { Order, OrderStatus } from '../../models/order.model';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css'
})
export class AdminOrders {
  orderService = inject(OrderService);

  statusFilter = signal<string>('ALL');
  selectedOrder = signal<Order | null>(null);

  filteredOrders = computed(() => {
    const filter = this.statusFilter();
    const all = this.orderService.orders();
    if (filter === 'ALL') return all;
    return all.filter((o) => o.status === filter);
  });

  onStatusChange(orderId: string, newStatus: OrderStatus): void {
    this.orderService.updateOrderStatus(orderId, newStatus);
  }

  toggleDetails(order: Order): void {
    this.selectedOrder.set(this.selectedOrder()?.id === order.id ? null : order);
  }
}