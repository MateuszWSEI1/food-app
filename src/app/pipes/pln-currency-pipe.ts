import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pln',
  standalone: true
})
export class PlnCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || isNaN(value)) {
      return '0.00 zł';
    }
    return `${value.toFixed(2)} zł`;
  }
}