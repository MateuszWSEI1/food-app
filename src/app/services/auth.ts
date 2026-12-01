import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  Address,
  AdminAccount,
  CustomerAccount,
  SafeUserAccount,
  UserAccount
} from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);

  // Prywatna baza kont (przechowuje wyłącznie skróty haseł)
  private usersSignal = signal<UserAccount[]>([
    {
      id: 'u-admin-1',
      name: 'Administrator Główny',
      email: 'admin@foodapp.pl',
      passwordHash: this.hashPassword('admin123'),
      phone: '500 100 200',
      role: 'admin'
    },
    {
      id: 'u-cust-1',
      name: 'Jan Kowalski',
      email: 'jan@kowalski.pl',
      passwordHash: this.hashPassword('jan123'),
      phone: '600 700 800',
      role: 'customer',
      deliveryAddress: {
        street: 'ul. Kwiatowa',
        buildingNumber: '10',
        apartmentNumber: '4',
        postalCode: '30-001',
        city: 'Kraków'
      }
    }
  ]);

  private currentUserId = signal<string | null>(null);

  // Aktualnie zalogowany użytkownik (bez pola passwordHash)
  currentUser = computed<SafeUserAccount | null>(() => {
    const id = this.currentUserId();
    if (!id) return null;
    const found = this.usersSignal().find((u) => u.id === id);
    return found ? this.toSafeUser(found) : null;
  });

  isLoggedIn = computed(() => this.currentUser() !== null);
  isAdmin = computed(() => this.currentUser()?.role === 'admin');
  isCustomer = computed(() => this.currentUser()?.role === 'customer');

  // Lista wszystkich użytkowników bez haseł (dla panelu admina)
  allUsers = computed<SafeUserAccount[]>(() =>
    this.usersSignal().map((u) => this.toSafeUser(u))
  );

  private hashPassword(raw: string): string {
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = (hash << 5) - hash + raw.charCodeAt(i);
      hash |= 0;
    }
    return `sha_mock_${Math.abs(hash).toString(16)}`;
  }

  private toSafeUser(user: UserAccount): SafeUserAccount {
    const { passwordHash, ...safe } = user;
    return safe;
  }

  login(email: string, password: string): { ok: boolean; error?: string } {
    const normalizedEmail = email.trim().toLowerCase();
    const user = this.usersSignal().find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user || user.passwordHash !== this.hashPassword(password)) {
      return { ok: false, error: 'Nieprawidłowy adres e-mail lub hasło.' };
    }

    this.currentUserId.set(user.id);
    return { ok: true };
  }

  logout(): void {
    this.currentUserId.set(null);
    this.router.navigate(['/login']);
  }

  // FR-01: Publiczna rejestracja zawsze tworzy konto z rolą 'customer'
  registerCustomer(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    deliveryAddress: Address;
  }): { ok: boolean; error?: string } {
    const normalizedEmail = data.email.trim().toLowerCase();
    const exists = this.usersSignal().some((u) => u.email.toLowerCase() === normalizedEmail);

    if (exists) {
      return { ok: false, error: 'Podany adres e-mail jest już zajęty.' };
    }

    const newCustomer: CustomerAccount = {
      id: `u-cust-${Date.now()}`,
      name: data.name.trim(),
      email: normalizedEmail,
      passwordHash: this.hashPassword(data.password),
      phone: data.phone?.trim() || undefined,
      role: 'customer',
      deliveryAddress: { ...data.deliveryAddress }
    };

    this.usersSignal.update((list) => [...list, newCustomer]);
    return { ok: true };
  }

  // FR-03: Tylko zalogowany Admin może utworzyć konto administracyjne
  createAdmin(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): { ok: boolean; error?: string } {
    if (!this.isAdmin()) {
      return { ok: false, error: 'Brak uprawnień do tworzenia konta administratora.' };
    }

    const normalizedEmail = data.email.trim().toLowerCase();
    const exists = this.usersSignal().some((u) => u.email.toLowerCase() === normalizedEmail);

    if (exists) {
      return { ok: false, error: 'Podany adres e-mail jest już zajęty.' };
    }

    const newAdmin: AdminAccount = {
      id: `u-admin-${Date.now()}`,
      name: data.name.trim(),
      email: normalizedEmail,
      passwordHash: this.hashPassword(data.password),
      phone: data.phone?.trim() || undefined,
      role: 'admin'
    };

    this.usersSignal.update((list) => [...list, newAdmin]);
    return { ok: true };
  }

  // FR-04: Edycja własnego profilu (bez możliwości zmiany roli)
  updateOwnProfile(data: {
    name: string;
    email: string;
    phone?: string;
    deliveryAddress?: Address;
  }): { ok: boolean; error?: string } {
    const currentId = this.currentUserId();
    if (!currentId) {
      return { ok: false, error: 'Użytkownik niezalogowany.' };
    }

    const normalizedEmail = data.email.trim().toLowerCase();
    const emailTaken = this.usersSignal().some(
      (u) => u.id !== currentId && u.email.toLowerCase() === normalizedEmail
    );

    if (emailTaken) {
      return { ok: false, error: 'Ten adres e-mail jest już używany przez inne konto.' };
    }

    this.usersSignal.update((list) =>
      list.map((u) => {
        if (u.id !== currentId) return u;
        if (u.role === 'customer') {
          return {
            ...u,
            name: data.name.trim(),
            email: normalizedEmail,
            phone: data.phone?.trim() || undefined,
            deliveryAddress: data.deliveryAddress ? { ...data.deliveryAddress } : u.deliveryAddress
          };
        }
        return {
          ...u,
          name: data.name.trim(),
          email: normalizedEmail,
          phone: data.phone?.trim() || undefined
        };
      })
    );

    return { ok: true };
  }

  // FR-08: Reset hasła przez admina
  resetUserPassword(userId: string, newPassword: string): { ok: boolean; error?: string } {
    if (!this.isAdmin()) {
      return { ok: false, error: 'Brak uprawnień.' };
    }
    this.usersSignal.update((list) =>
      list.map((u) =>
        u.id === userId ? { ...u, passwordHash: this.hashPassword(newPassword) } : u
      )
    );
    return { ok: true };
  }

  // FR-08: Usunięcie konta przez admina
  deleteUser(userId: string): { ok: boolean; error?: string } {
    if (!this.isAdmin()) {
      return { ok: false, error: 'Brak uprawnień.' };
    }
    if (userId === this.currentUserId()) {
      return { ok: false, error: 'Nie możesz usunąć aktualnie zalogowanego własnego konta.' };
    }
    this.usersSignal.update((list) => list.filter((u) => u.id !== userId));
    return { ok: true };
  }
}