import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  activeView = input<'customer' | 'admin'>('customer');
  viewChange = output<'customer' | 'admin'>();

  switchView(view: 'customer' | 'admin'): void {
    this.viewChange.emit(view);
  }
}