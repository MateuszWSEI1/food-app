import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { RestaurantCard } from './components/restaurant-card/restaurant-card';
import { CuisineType, Restaurant } from './models/restaurant.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Header, Footer, RestaurantCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  cuisineOptions = Object.values(CuisineType);

  searchQuery = signal<string>('');
  selectedCuisine = signal<string>('ALL');
  onlyOpen = signal<boolean>(false);
  sortBy = signal<'default' | 'rating' | 'deliveryTime' | 'deliveryFee'>('default');

  restaurants = signal<Restaurant[]>([
    {
      id: 1,
      name: 'Burger House',
      description: 'Soczyste burgery ze 100% wołowiny i domowe frytki belgijskie.',
      cuisine: CuisineType.Burger,
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
      rating: 4.8,
      deliveryTimeMin: 25,
      deliveryTimeMax: 40,
      deliveryFee: 8,
      minimumOrderValue: 35,
      address: 'ul. Rynek 12',
      isActive: true
    },
    {
      id: 2,
      name: 'Night Burger & Grill',
      description: 'Podwójne smash burgery i krążki cebulowe.',
      cuisine: CuisineType.Burger,
      imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600',
      rating: 4.3,
      deliveryTimeMin: 35,
      deliveryTimeMax: 50,
      deliveryFee: 10,
      minimumOrderValue: 40,
      address: 'ul. Nocna 4',
      isActive: false
    },
    {
      id: 3,
      name: 'La Bella Pizza',
      description: 'Włoska pizza neapolitańska z pieca opalanego drewnem.',
      cuisine: CuisineType.Pizza,
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
      rating: 4.6,
      deliveryTimeMin: 30,
      deliveryTimeMax: 45,
      deliveryFee: 6,
      minimumOrderValue: 40,
      address: 'ul. Włoska 5',
      isActive: true
    },
    {
      id: 4,
      name: 'Pierogarnia Babci',
      description: 'Tradycyjne polskie pierogi lepione ręcznie oraz domowe zupy.',
      cuisine: CuisineType.Polska,
      imageUrl: 'https://images.unsplash.com/photo-1541696490-8744a5dc0228?w=600',
      rating: 4.9,
      deliveryTimeMin: 20,
      deliveryTimeMax: 35,
      deliveryFee: 5,
      minimumOrderValue: 30,
      address: 'ul. Główna 22',
      isActive: true
    },
    {
      id: 5,
      name: 'Sakura Sushi',
      description: 'Świeże rolki nigiri, uramaki i zestawy lunchowe.',
      cuisine: CuisineType.Sushi,
      imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600',
      rating: 4.7,
      deliveryTimeMin: 40,
      deliveryTimeMax: 60,
      deliveryFee: 12,
      minimumOrderValue: 60,
      address: 'ul. Japońska 8',
      isActive: true
    },
    {
      id: 6,
      name: 'Green Bowl Fit',
      description: 'Zdrowe miski pełne warzyw, kasz i białka roślinnego.',
      cuisine: CuisineType.Dietetyczna,
      imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
      rating: 4.5,
      deliveryTimeMin: 15,
      deliveryTimeMax: 25,
      deliveryFee: 4,
      minimumOrderValue: 25,
      address: 'ul. Zielona 14',
      isActive: false
    }
  ]);

  filteredRestaurants = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const cuisine = this.selectedCuisine();
    const onlyOpen = this.onlyOpen();
    const sort = this.sortBy();

    const result = this.restaurants().filter((restaurant) => {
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
}