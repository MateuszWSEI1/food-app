import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { RestaurantCard } from './components/restaurant-card/restaurant-card';
import { CuisineType, Restaurant } from './models/restaurant.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Footer, RestaurantCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  restaurants: Restaurant[] = [
    {
      id: 1,
      name: 'Burger House',
      description: 'Soczyste burgery ze 100% wołowiny i domowe frytki belgijskie.',
      cuisine: CuisineType.American,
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
      name: 'La Bella Pasta',
      description: 'Włoska pizza na cienkim cieście i świeże makarony wyrabiane na miejscu.',
      cuisine: CuisineType.Italian,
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
      id: 3,
      name: 'Pierogarnia Babci',
      description: 'Tradycyjne polskie pierogi lepione ręcznie oraz domowe zupy.',
      cuisine: CuisineType.Polish,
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
      id: 4,
      name: 'Bangkok Street Food',
      description: 'Aromatyczny Pad Thai, zielone curry i chrupiące sajgonki.',
      cuisine: CuisineType.Thai,
      imageUrl: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600',
      rating: 4.5,
      deliveryTimeMin: 40,
      deliveryTimeMax: 60,
      deliveryFee: 10,
      minimumOrderValue: 50,
      address: 'ul. Azjatycka 8',
      isActive: false
    }
  ];
}