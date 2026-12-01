import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  errorMessage = signal<string | null>(null);

  registerForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    phone: [''],
    street: ['', [Validators.required]],
    buildingNumber: ['', [Validators.required]],
    apartmentNumber: [''],
    postalCode: ['', [Validators.required]],
    city: ['', [Validators.required]]
  });

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const v = this.registerForm.getRawValue();
    const res = this.auth.registerCustomer({
      name: v.name,
      email: v.email,
      password: v.password,
      phone: v.phone,
      deliveryAddress: {
        street: v.street,
        buildingNumber: v.buildingNumber,
        apartmentNumber: v.apartmentNumber || undefined,
        postalCode: v.postalCode,
        city: v.city
      }
    });

    if (!res.ok) {
      this.errorMessage.set(res.error || 'Błąd rejestracji.');
      return;
    }

    this.router.navigate(['/login']);
  }
}