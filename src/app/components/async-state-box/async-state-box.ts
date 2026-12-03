import { Component, input, output } from '@angular/core';

export type AsyncStatus = 'loading' | 'success' | 'empty' | 'error';

@Component({
  selector: 'app-async-state-box',
  standalone: true,
  imports: [],
  templateUrl: './async-state-box.html',
  styleUrl: './async-state-box.css'
})
export class AsyncStateBox {
  status = input.required<AsyncStatus>();
  loadingText = input<string>('Ładowanie danych...');
  emptyText = input<string>('Brak danych do wyświetlenia.');
  retry = output<void>();
}