import { Component, input, output } from '@angular/core';
import { Restaurant } from '../../models/restaurant.model';
import { UnavailableDirective } from '../../directives/unavailable';
import { PlnCurrencyPipe } from '../../pipes/pln-currency-pipe';

@Component({
  selector: 'app-restaurant-card',
  standalone: true,
  imports: [UnavailableDirective, PlnCurrencyPipe],
  templateUrl: './restaurant-card.html',
  styleUrl: './restaurant-card.css'
})
export class RestaurantCard {
  restaurant = input.required<Restaurant>();
  select = output<Restaurant>();

  onCardClick(): void {
    this.select.emit(this.restaurant());
  }
}