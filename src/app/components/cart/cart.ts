import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { PlnCurrencyPipe } from '../../pipes/pln-currency-pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, PlnCurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  cart = inject(CartService);
  private router = inject(Router);

  onQuantityInput(productId: number, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.cart.updateQuantity(productId, value);
  }

  proceedToCheckout(): void {
    if (this.cart.isEmpty() || this.cart.isBelowMinimum()) return;
    this.router.navigate(['/checkout']);
  }
}