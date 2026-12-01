import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  private fb = inject(FormBuilder);
  auth = inject(AuthService);

  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  profileForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    street: [''],
    buildingNumber: [''],
    apartmentNumber: [''],
    postalCode: [''],
    city: ['']
  });

  constructor() {
    effect(() => {
      const user = this.auth.currentUser();
      if (!user) return;

      this.profileForm.patchValue({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        street: user.role === 'customer' ? user.deliveryAddress.street : '',
        buildingNumber: user.role === 'customer' ? user.deliveryAddress.buildingNumber : '',
        apartmentNumber: user.role === 'customer' ? user.deliveryAddress.apartmentNumber || '' : '',
        postalCode: user.role === 'customer' ? user.deliveryAddress.postalCode : '',
        city: user.role === 'customer' ? user.deliveryAddress.city : ''
      });
    });
  }

  onSubmit(): void {
    const user = this.auth.currentUser();
    if (!user || this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const v = this.profileForm.getRawValue();
    const res = this.auth.updateOwnProfile({
      name: v.name,
      email: v.email,
      phone: v.phone,
      deliveryAddress:
        user.role === 'customer'
          ? {
              street: v.street,
              buildingNumber: v.buildingNumber,
              apartmentNumber: v.apartmentNumber || undefined,
              postalCode: v.postalCode,
              city: v.city
            }
          : undefined
    });

    if (!res.ok) {
      this.errorMessage.set(res.error || 'Nie udało się zapisać profilu.');
      this.successMessage.set(null);
      return;
    }

    this.errorMessage.set(null);
    this.successMessage.set('Profil został zaktualizowany.');
  }
}