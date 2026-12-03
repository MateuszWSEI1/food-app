import { computed, Injectable, signal } from '@angular/core';
import { CartItem } from '../models/order.model';
import { Product, Restaurant } from '../models/restaurant.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  restaurant = signal<Restaurant | null>(null);
  items = signal<CartItem[]>([]);

  // Konflikt przy próbie dodania produktu z innej restauracji (FR-05)
  pendingConflict = signal<{ restaurant: Restaurant; product: Product } | null>(null);

  totalItemsCount = computed(() =>
    this.items().reduce((acc, item) => acc + item.quantity, 0)
  );

  itemsTotal = computed(() =>
    this.items().reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  );

  deliveryFee = computed(() => {
    const rest = this.restaurant();
    return rest && this.items().length > 0 ? rest.deliveryFee : 0;
  });

  totalToPay = computed(() => this.itemsTotal() + this.deliveryFee());

  isEmpty = computed(() => this.items().length === 0);

  // FR-01 & FR-05: Dodawanie produktu z kontrolą jednej restauracji
  addProduct(restaurant: Restaurant, product: Product): 'added' | 'conflict' {
    if (!product.isAvailable || !restaurant.isActive) {
      return 'added';
    }

    const currentRest = this.restaurant();
    if (currentRest && currentRest.id !== restaurant.id && this.items().length > 0) {
      this.pendingConflict.set({ restaurant, product });
      return 'conflict';
    }

    this.restaurant.set(restaurant);
    this.items.update((list) => {
      const existing = list.find((i) => i.product.id === product.id);
      if (existing) {
        return list.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...list, { product, quantity: 1 }];
    });

    return 'added';
  }

  // Opcja 1 konfliktu: Anuluj dodawanie nowego produktu
  cancelConflict(): void {
    this.pendingConflict.set(null);
  }

  // Opcja 2 konfliktu: Anuluj bieżące zamówienie i dodaj nowe zamówienie
  replaceCartWithConflict(): void {
    const conflict = this.pendingConflict();
    if (!conflict) return;

    this.restaurant.set(conflict.restaurant);
    this.items.set([{ product: conflict.product, quantity: 1 }]);
    this.pendingConflict.set(null);
  }

  // FR-02: Zmiana ilości (+, -, lub konkretna wartość z pola tekstowego)
  updateQuantity(productId: number, quantity: number): void {
    const parsed = Math.floor(Number(quantity));
    if (isNaN(parsed) || parsed <= 0) {
      this.removeProduct(productId);
      return;
    }

    this.items.update((list) =>
      list.map((i) => (i.product.id === productId ? { ...i, quantity: parsed } : i))
    );
  }

  // FR-03: Usunięcie produktu
  removeProduct(productId: number): void {
    this.items.update((list) => list.filter((i) => i.product.id !== productId));
    if (this.items().length === 0) {
      this.restaurant.set(null);
    }
  }

  clearCart(): void {
    this.items.set([]);
    this.restaurant.set(null);
    this.pendingConflict.set(null);
  }
}