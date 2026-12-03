import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RestaurantCard } from '../restaurant-card/restaurant-card';
import { RestaurantDetails } from '../restaurant-details/restaurant-details';
import { AsyncStateBox, AsyncStatus } from '../async-state-box/async-state-box';
import { CuisineType, Product, Restaurant } from '../../models/restaurant.model';
import { RestaurantService } from '../../services/restaurant';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-customer-home',
  standalone: true,
  imports: [FormsModule, RouterLink, RestaurantCard, RestaurantDetails, AsyncStateBox],
  templateUrl: './customer-home.html',
  styleUrl: './customer-home.css'
})
export class CustomerHome implements OnInit {
  restaurantService = inject(RestaurantService);
  cart = inject(CartService);

  cuisineOptions = Object.values(CuisineType);
  searchQuery = signal<string>('');
  selectedCuisine = signal<string>('ALL');
  onlyOpen = signal<boolean>(false);
  sortBy = signal<'default' | 'rating' | 'deliveryTime' | 'deliveryFee'>('default');

  selectedRestaurant = signal<Restaurant | null>(null);
  detailsStatus = signal<AsyncStatus>('success');
  lastRequestedRestaurantId = signal<number | null>(null);
  addedToast = signal<string | null>(null);

  ngOnInit(): void {
    this.restaurantService.loadRestaurants();
  }

  filteredRestaurants = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const cuisine = this.selectedCuisine();
    const onlyOpen = this.onlyOpen();
    const sort = this.sortBy();

    const result = this.restaurantService.restaurants().filter((restaurant) => {
      const matchesName = restaurant.name.toLowerCase().includes(query);
      const matchesCuisine = cuisine === 'ALL' || restaurant.cuisine === cuisine;
      const matchesStatus = !onlyOpen || restaurant.isActive;
      return matchesName && matchesCuisine && matchesStatus;
    });

    return [...result].sort((a, b) => {
      switch (sort) {
        case 'rating':
          return b.rating - a.rating;
        case 'deliveryTime':
          return a.deliveryTimeMin - b.deliveryTimeMin;
        case 'deliveryFee':
          return a.deliveryFee - b.deliveryFee;
        default:
          return 0;
      }
    });
  });

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedCuisine.set('ALL');
    this.onlyOpen.set(false);
    this.sortBy.set('default');
  }

  // FR-02 & FR-03: Pobieranie szczegółów restauracji i jej menu z API
  async openRestaurant(restaurant: Restaurant): Promise<void> {
    this.lastRequestedRestaurantId.set(restaurant.id);
    this.detailsStatus.set('loading');

    try {
      const [details, menu] = await Promise.all([
        this.restaurantService.fetchRestaurantById(restaurant.id),
        this.restaurantService.fetchRestaurantMenus(restaurant.id)
      ]);
      this.selectedRestaurant.set({ ...details, menu });
      this.detailsStatus.set('success');
    } catch {
      this.selectedRestaurant.set(null);
      this.detailsStatus.set('error');
    }
  }

  retryOpenRestaurant(): void {
    const id = this.lastRequestedRestaurantId();
    if (id !== null) {
      this.openRestaurant({ id } as Restaurant);
    }
  }

  closeRestaurant(): void {
    this.selectedRestaurant.set(null);
    this.lastRequestedRestaurantId.set(null);
    this.detailsStatus.set('success');
  }

  handleAddToCart(product: Product): void {
    const rest = this.selectedRestaurant();
    if (!rest) return;

    const status = this.cart.addProduct(rest, product);
    if (status === 'added') {
      this.addedToast.set(`Dodano do koszyka: ${product.name}`);
      setTimeout(() => this.addedToast.set(null), 2500);
    }
  }

  toggleSimulateError(): void {
    this.restaurantService.simulateError.update((v) => !v);
    if (this.lastRequestedRestaurantId() === null) {
      this.restaurantService.loadRestaurants();
    }
  }
}