import { Component, input, output } from '@angular/core';
import { Restaurant } from '../../models/restaurant.model';

@Component({
  selector: 'app-restaurant-card',
  standalone: true,
  imports: [],
  templateUrl: './restaurant-card.html',
  styleUrl: './restaurant-card.css'
})
export class RestaurantCard {
  restaurant = input.required<Restaurant>();
  select = output<Restaurant>();

  onSelect(): void {
    this.select.emit(this.restaurant());
  }
}