import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-striped-digit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './striped-digit.component.html',
  styleUrls: ['./striped-digit.component.css']
})
export class StripedDigitComponent {
  @Input() digit = 0;
  digits = Array.from({ length: 10 }, (_, i) => i);
  slotHeight = 60; // px height of each digit slot

  get transform(): string {
    return `translateY(-${this.digit * this.slotHeight}px)`;
  }
}
