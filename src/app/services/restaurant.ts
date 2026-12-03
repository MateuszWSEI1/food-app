import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { MenuCategory, Product, Restaurant } from '../models/restaurant.model';
import { AsyncStatus } from '../components/async-state-box/async-state-box';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private http = inject(HttpClient);

  restaurants = signal<Restaurant[]>([]);
  listStatus = signal<AsyncStatus>('loading');

  // Symulacja błędu do przetestowania przycisku [Retry]
  simulateError = signal<boolean>(false);

  async loadRestaurants(): Promise<void> {
    this.listStatus.set('loading');
    try {
      const suffix = this.simulateError() ? '?fail=true' : '';
      const data = await firstValueFrom(
        this.http.get<Restaurant[]>(`/api/restaurants${suffix}`)
      );
      this.restaurants.set(data);
      this.listStatus.set(data.length === 0 ? 'empty' : 'success');
    } catch {
      this.listStatus.set('error');
    }
  }

  // GET /api/restaurants/:id
  async fetchRestaurantById(id: number): Promise<Restaurant> {
    const suffix = this.simulateError() ? '?fail=true' : '';
    return firstValueFrom(
      this.http.get<Restaurant>(`/api/restaurants/${id}${suffix}`)
    );
  }

  // GET /api/restaurants/:id/menus
  async fetchRestaurantMenus(restaurantId: number): Promise<MenuCategory[]> {
    const suffix = this.simulateError() ? '?fail=true' : '';
    return firstValueFrom(
      this.http.get<MenuCategory[]>(`/api/restaurants/${restaurantId}/menus${suffix}`)
    );
  }

  // GET /api/menus/:id/categories
  async fetchMenuCategories(menuId: number): Promise<MenuCategory[]> {
    return firstValueFrom(
      this.http.get<MenuCategory[]>(`/api/menus/${menuId}/categories`)
    );
  }

  // GET /api/categories/:id/products
  async fetchCategoryProducts(categoryId: number): Promise<Product[]> {
    return firstValueFrom(
      this.http.get<Product[]>(`/api/categories/${categoryId}/products`)
    );
  }

  async saveRestaurant(saved: Restaurant): Promise<void> {
    await firstValueFrom(this.http.post<Restaurant>('/api/restaurants', saved));
    await this.loadRestaurants();
  }

  async toggleRestaurantStatus(id: number): Promise<void> {
    await firstValueFrom(this.http.patch(`/api/restaurants/${id}/toggle`, {}));
    await this.loadRestaurants();
  }
}