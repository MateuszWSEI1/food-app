import { Component, input, output } from '@angular/core';
import { Product, Restaurant } from '../../models/restaurant.model';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-restaurant-details',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './restaurant-details.html',
  styleUrl: './restaurant-details.css'
})
export class RestaurantDetails {
  restaurant = input.required<Restaurant>();
  back = output<void>();
  productAdded = output<Product>();

  onBack(): void {
    this.back.emit();
  }

  onAddProduct(product: Product): void {
    this.productAdded.emit(product);
  }
}