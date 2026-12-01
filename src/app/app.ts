import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { RestaurantCard } from './components/restaurant-card/restaurant-card';
import { RestaurantDetails } from './components/restaurant-details/restaurant-details';
import { AdminRestaurants } from './components/admin-restaurants/admin-restaurants';
import { CuisineType, Product, Restaurant } from './models/restaurant.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, Header, Footer, RestaurantCard, RestaurantDetails, AdminRestaurants],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  cuisineOptions = Object.values(CuisineType);

  // Przełącznik między częścią klienta a panelem administracyjnym
  currentView = signal<'customer' | 'admin'>('customer');

  searchQuery = signal<string>('');
  selectedCuisine = signal<string>('ALL');
  onlyOpen = signal<boolean>(false);
  sortBy = signal<'default' | 'rating' | 'deliveryTime' | 'deliveryFee'>('default');

  selectedRestaurant = signal<Restaurant | null>(null);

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
      isActive: true,
      menu: [
        {
          id: 101,
          name: 'Burgers',
          products: [
            {
              id: 1001,
              name: 'Classic Burger',
              description: 'Wołowina 200g, sałata, pomidor, pikle, autorski sos.',
              price: 32.0,
              imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
              isAvailable: true
            },
            {
              id: 1002,
              name: 'Cheeseburger',
              description: 'Wołowina 200g, podwójny ser cheddar, czerwona cebula, musztarda.',
              price: 35.0,
              imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400',
              isAvailable: true
            },
            {
              id: 1003,
              name: 'Bacon Truffle Burger',
              description: 'Wołowina 200g, chrupiący boczek, majonez truflowy, rukola.',
              price: 41.0,
              imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400',
              isAvailable: false
            }
          ]
        },
        {
          id: 102,
          name: 'Fries',
          products: [
            {
              id: 1004,
              name: 'French Fries',
              description: 'Chrupiące frytki belgijskie z solą morską.',
              price: 14.0,
              imageUrl: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400',
              isAvailable: true
            },
            {
              id: 1005,
              name: 'Cheese Fries',
              description: 'Frytki z sosem serowym cheddar i prażoną cebulką.',
              price: 18.0,
              imageUrl: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400',
              isAvailable: true
            }
          ]
        },
        {
          id: 103,
          name: 'Drinks',
          products: [
            {
              id: 1006,
              name: 'Cola 0.33l',
              description: 'Schłodzony napój gazowany w puszce.',
              price: 8.0,
              isAvailable: true
            },
            {
              id: 1007,
              name: 'Woda mineralna 0.5l',
              description: 'Woda niegazowana.',
              price: 6.0,
              isAvailable: true
            }
          ]
        }
      ]
    },
    {
      id: 2,
      name: 'Night Burger & Grill',
      description: 'Podwójne smash burgery i krążki cebulowe.',
      cuisine: CuisineType.Burger,
      imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600',
      rating: 4.3,
      deliveryTimeMin: 35,
      deliveryTimeMax: 50,
      deliveryFee: 10,
      minimumOrderValue: 40,
      address: 'ul. Nocna 4',
      isActive: false,
      menu: [
        {
          id: 201,
          name: 'Smash Burgers',
          products: [
            {
              id: 2001,
              name: 'Double Smash',
              description: 'Dwa cienkie kotlety wołowe, cheddar, sos firmowy.',
              price: 36.0,
              isAvailable: true
            }
          ]
        }
      ]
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
      isActive: true,
      menu: [
        {
          id: 301,
          name: 'Pizza Klasyczna',
          products: [
            {
              id: 3001,
              name: 'Margherita',
              description: 'Sos pomidorowy San Marzano, mozzarella fior di latte, świeża bazylia.',
              price: 34.0,
              imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
              isAvailable: true
            },
            {
              id: 3002,
              name: 'Pepperoni',
              description: 'Sos pomidorowy, mozzarella, włoskie salami pepperoni.',
              price: 41.0,
              imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
              isAvailable: true
            }
          ]
        },
        {
          id: 302,
          name: 'Desery',
          products: [
            {
              id: 3003,
              name: 'Tiramisu',
              description: 'Klasyczny włoski deser na bazie mascarpone i espresso.',
              price: 22.0,
              isAvailable: false
            }
          ]
        }
      ]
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
      isActive: true,
      menu: [
        {
          id: 401,
          name: 'Pierogi (8 szt.)',
          products: [
            {
              id: 4001,
              name: 'Pierogi Ruskie',
              description: 'Farsz z twarogu, ziemniaków i karmelizowanej cebulki.',
              price: 26.0,
              isAvailable: true
            },
            {
              id: 4002,
              name: 'Pierogi z mięsem',
              description: 'Tradycyjny farsz wieprzowo-wołowy z okrasą.',
              price: 29.0,
              isAvailable: true
            }
          ]
        }
      ]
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
      isActive: true,
      menu: [
        {
          id: 501,
          name: 'Rolki Futomaki (6 szt.)',
          products: [
            {
              id: 5001,
              name: 'Futomak z łososiem',
              description: 'Świeży łosoś, awokado, ogórek, serek kremowy.',
              price: 32.0,
              isAvailable: true
            },
            {
              id: 5002,
              name: 'Futomak z tuńczykiem',
              description: 'Tuńczyk, oshinko, kampio, pikantny majonez.',
              price: 36.0,
              isAvailable: false
            }
          ]
        }
      ]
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
      isActive: false,
      menu: [
        {
          id: 601,
          name: 'Miski mocy',
          products: [
            {
              id: 6001,
              name: 'Buddha Bowl',
              description: 'Komosa ryżowa, pieczony batat, ciecierzyca, awokado, tahini.',
              price: 33.0,
              isAvailable: true
            }
          ]
        }
      ]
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

  switchView(view: 'customer' | 'admin'): void {
    this.currentView.set(view);
    if (view === 'admin') {
      this.selectedRestaurant.set(null);
    }
  }

  resetFilters(): void {
    this.searchQuery.set('');
    this.selectedCuisine.set('ALL');
    this.onlyOpen.set(false);
    this.sortBy.set('default');
  }

  openRestaurant(restaurant: Restaurant): void {
    this.selectedRestaurant.set(restaurant);
  }

  closeRestaurant(): void {
    this.selectedRestaurant.set(null);
  }

  handleAddToCart(product: Product): void {
    alert(`Dodano do koszyka: ${product.name} (${product.price.toFixed(2)} zł)`);
  }

  // CRUD Admina: tworzenie lub aktualizacja restauracji
  handleSaveRestaurant(saved: Restaurant): void {
    this.restaurants.update((list) => {
      const exists = list.some((r) => r.id === saved.id);
      if (exists) {
        return list.map((r) => (r.id === saved.id ? saved : r));
      }
      return [...list, saved];
    });
  }

  // CRUD Admina: dezaktywacja / aktywacja bez usuwania danych
  handleToggleRestaurantStatus(id: number): void {
    this.restaurants.update((list) =>
      list.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    );
  }
}