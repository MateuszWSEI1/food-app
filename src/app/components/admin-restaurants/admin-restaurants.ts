import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CuisineType, Restaurant } from '../../models/restaurant.model';
import { RestaurantService } from '../../services/restaurant';

@Component({
  selector: 'app-admin-restaurants',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-restaurants.html',
  styleUrl: './admin-restaurants.css'
})
export class AdminRestaurants implements OnInit {
  private fb = inject(FormBuilder);
  private restaurantService = inject(RestaurantService);

  restaurants = this.restaurantService.restaurants;
  cuisineOptions = Object.values(CuisineType);

  isFormOpen = signal<boolean>(false);
  editingRestaurant = signal<Restaurant | null>(null);

  ngOnInit(): void {
    this.restaurantService.loadRestaurants();
  }

  restaurantForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: ['', [Validators.required, Validators.minLength(5)]],
    cuisine: [CuisineType.Burger, [Validators.required]],
    imageUrl: [''],
    rating: [4.5, [Validators.required, Validators.min(1), Validators.max(5)]],
    deliveryTimeMin: [20, [Validators.required, Validators.min(1)]],
    deliveryTimeMax: [40, [Validators.required, Validators.min(1)]],
    deliveryFee: [5, [Validators.required, Validators.min(0)]],
    minimumOrderValue: [30, [Validators.required, Validators.min(0)]],
    address: ['', [Validators.required, Validators.minLength(3)]],
    isActive: [true]
  });

  openCreateForm(): void {
    this.editingRestaurant.set(null);
    this.restaurantForm.reset({
      name: '',
      description: '',
      cuisine: CuisineType.Burger,
      imageUrl: '',
      rating: 4.5,
      deliveryTimeMin: 20,
      deliveryTimeMax: 40,
      deliveryFee: 5,
      minimumOrderValue: 30,
      address: '',
      isActive: true
    });
    this.isFormOpen.set(true);
  }

  openEditForm(restaurant: Restaurant): void {
    this.editingRestaurant.set(restaurant);
    this.restaurantForm.reset({
      name: restaurant.name,
      description: restaurant.description,
      cuisine: restaurant.cuisine,
      imageUrl: restaurant.imageUrl || '',
      rating: restaurant.rating,
      deliveryTimeMin: restaurant.deliveryTimeMin,
      deliveryTimeMax: restaurant.deliveryTimeMax,
      deliveryFee: restaurant.deliveryFee,
      minimumOrderValue: restaurant.minimumOrderValue,
      address: restaurant.address,
      isActive: restaurant.isActive
    });
    this.isFormOpen.set(true);
  }

  cancelForm(): void {
    this.isFormOpen.set(false);
    this.editingRestaurant.set(null);
  }

  async onSubmit(): Promise<void> {
    if (this.restaurantForm.invalid) {
      this.restaurantForm.markAllAsTouched();
      return;
    }

    const formValue = this.restaurantForm.getRawValue();
    const existing = this.editingRestaurant();

    const restaurantData: Restaurant = {
      id: existing ? existing.id : Date.now(),
      name: formValue.name.trim(),
      description: formValue.description.trim(),
      cuisine: formValue.cuisine,
      imageUrl: formValue.imageUrl.trim() || undefined,
      rating: Number(formValue.rating),
      deliveryTimeMin: Number(formValue.deliveryTimeMin),
      deliveryTimeMax: Number(formValue.deliveryTimeMax),
      deliveryFee: Number(formValue.deliveryFee),
      minimumOrderValue: Number(formValue.minimumOrderValue),
      address: formValue.address.trim(),
      isActive: formValue.isActive,
      menu: existing ? existing.menu : []
    };

    await this.restaurantService.saveRestaurant(restaurantData);
    this.cancelForm();
  }

  async onToggleActive(id: number): Promise<void> {
    await this.restaurantService.toggleRestaurantStatus(id);
  }
}