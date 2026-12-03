import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';
import { AuthService } from '../../services/auth';
import { PaymentMethod } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  cart = inject(CartService);
  private orderService = inject(OrderService);
  private auth = inject(AuthService);

  paymentMethods: PaymentMethod[] = ['BLIK', 'Karta płatnicza', 'Gotówka przy odbiorze'];
  isSubmitting = signal<boolean>(false);
  submitError = signal<string | null>(null);

  checkoutForm = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.minLength(6)]],
    street: ['', [Validators.required]],
    buildingNumber: ['', [Validators.required]],
    apartmentNumber: [''],
    postalCode: ['', [Validators.required]],
    city: ['', [Validators.required]],
    paymentMethod: ['BLIK' as PaymentMethod, [Validators.required]]
  });

  ngOnInit(): void {
    if (this.cart.isEmpty() || this.cart.isBelowMinimum()) {
      this.router.navigate(['/cart']);
      return;
    }

    const user = this.auth.currentUser();
    if (user) {
      const parts = user.name.split(' ');
      this.checkoutForm.patchValue({
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' ') || '',
        email: user.email,
        phone: user.phone || '',
        street: user.role === 'customer' ? user.deliveryAddress.street : '',
        buildingNumber: user.role === 'customer' ? user.deliveryAddress.buildingNumber : '',
        apartmentNumber: user.role === 'customer' ? user.deliveryAddress.apartmentNumber || '' : '',
        postalCode: user.role === 'customer' ? user.deliveryAddress.postalCode : '',
        city: user.role === 'customer' ? user.deliveryAddress.city : ''
      });
    }
  }

  async onSubmit(): Promise<void> {
    if (this.cart.isEmpty() || this.checkoutForm.invalid || this.isSubmitting()) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const restaurant = this.cart.restaurant();
    const user = this.auth.currentUser();
    if (!restaurant) return;

    this.isSubmitting.set(true);
    this.submitError.set(null);

    try {
      await this.orderService.createOrder({
        userId: user ? user.id : 'guest',
        restaurant,
        items: this.cart.items(),
        itemsTotal: this.cart.itemsTotal(),
        deliveryFee: this.cart.deliveryFee(),
        totalAmount: this.cart.totalToPay(),
        customerData: this.checkoutForm.getRawValue()
      });

      this.cart.clearCart();
      this.router.navigate(['/orders']);
    } catch {
      this.submitError.set('Unable to load data. Nie udało się wysłać zamówienia.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}