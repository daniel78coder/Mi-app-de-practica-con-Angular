import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatPhone',
  standalone: true
})
export class FormatPhonePipe implements PipeTransform {
  transform(phone: string): string {
    if (!phone) return '';

    // Formato: +XX (XXX) XXX-XXXX
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.length === 10) {
      return `+1 (${cleaned.slice(0,3)}) ${cleaned.slice(3,6)}-${cleaned.slice(6)}`;
    }

    return phone;
  }
}
