import { Directive, input } from '@angular/core';

@Directive({
  selector: '[appUnavailable]',
  standalone: true,
  host: {
    '[style.opacity]': 'isUnavailable() ? "0.6" : "1"',
    '[style.cursor]': 'isUnavailable() ? "not-allowed" : "pointer"',
    '[attr.title]': 'isUnavailable() ? "Pozycja obecnie niedostępna" : ""'
  }
})
export class UnavailableDirective {
  isUnavailable = input<boolean>(false, { alias: 'appUnavailable' });
}