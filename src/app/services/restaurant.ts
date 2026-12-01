import { Injectable, signal } from '@angular/core';
import { CuisineType, Restaurant } from '../models/restaurant.model';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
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
            }
          ]
        }
      ]
    }
  ]);

  saveRestaurant(saved: Restaurant): void {
    this.restaurants.update((list) => {
      const exists = list.some((r) => r.id === saved.id);
      if (exists) {
        return list.map((r) => (r.id === saved.id ? saved : r));
      }
      return [...list, saved];
    });
  }

  toggleRestaurantStatus(id: number): void {
    this.restaurants.update((list) =>
      list.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    );
  }
}