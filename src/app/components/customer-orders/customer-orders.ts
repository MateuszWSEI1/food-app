import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order';
import { AuthService } from '../../services/auth';
import { Order } from '../../models/order.model';
import { AsyncStateBox } from '../async-state-box/async-state-box';

@Component({
  selector: 'app-customer-orders',
  standalone: true,
  imports: [RouterLink, AsyncStateBox],
  templateUrl: './customer-orders.html',
  styleUrl: './customer-orders.css'
})
export class CustomerOrders implements OnInit {
  orderService = inject(OrderService);
  private auth = inject(AuthService);

  selectedOrder = signal<Order | null>(null);

  ngOnInit(): void {
    this.orderService.loadOrders();
  }

  myOrders = computed(() => {
    const user = this.auth.currentUser();
    if (!user) return [];
    return this.orderService.orders().filter((o) => o.userId === user.id);
  });

  toggleDetails(order: Order): void {
    this.selectedOrder.set(this.selectedOrder()?.id === order.id ? null : order);
  }
}