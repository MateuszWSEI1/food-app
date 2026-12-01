import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-user-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './admin-user-create.html',
  styleUrl: './admin-user-create.css'
})
export class AdminUserCreate {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  errorMessage = signal<string | null>(null);

  adminForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    phone: ['']
  });

  onSubmit(): void {
    if (this.adminForm.invalid) {
      this.adminForm.markAllAsTouched();
      return;
    }

    const v = this.adminForm.getRawValue();
    const res = this.auth.createAdmin({
      name: v.name,
      email: v.email,
      password: v.password,
      phone: v.phone
    });

    if (!res.ok) {
      this.errorMessage.set(res.error || 'Błąd tworzenia konta administratora.');
      return;
    }

    this.router.navigate(['/admin/users']);
  }
}