import { Component, input, output } from '@angular/core';
import { Product } from '../../models/restaurant.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  product = input.required<Product>();
  restaurantClosed = input<boolean>(false);
  addToCart = output<Product>();

  onAdd(): void {
    if (this.product().isAvailable && !this.restaurantClosed()) {
      this.addToCart.emit(this.product());
    }
  }
}