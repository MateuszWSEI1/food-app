import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css'
})
export class AdminUsers {
  auth = inject(AuthService);
  feedback = signal<string | null>(null);

  onResetPassword(userId: string, userName: string): void {
    const newPass = prompt(`Podaj nowe hasło dla użytkownika ${userName}:`);
    if (!newPass || newPass.trim().length < 4) {
      alert('Hasło musi mieć co najmniej 4 znaki.');
      return;
    }
    const res = this.auth.resetUserPassword(userId, newPass.trim());
    if (res.ok) {
      this.feedback.set(`Zresetowano hasło dla konta: ${userName}.`);
    }
  }

  onDeleteUser(userId: string, userName: string): void {
    if (!confirm(`Czy na pewno chcesz usunąć konto: ${userName}?`)) {
      return;
    }
    const res = this.auth.deleteUser(userId);
    if (!res.ok) {
      this.feedback.set(res.error || 'Nie udało się usunąć konta.');
      return;
    }
    this.feedback.set(`Usunięto konto: ${userName}.`);
  }
}