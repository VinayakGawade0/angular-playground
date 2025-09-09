import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StripedDigitComponent } from '../striped-digit/striped-digit.component';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-clock',
  standalone: true,
  imports: [CommonModule, StripedDigitComponent],
  templateUrl: './clock.component.html',
  styleUrls: ['./clock.component.css']
})
export class ClockComponent implements OnInit, AfterViewInit, OnDestroy {
  digits: number[] = [0,0,0,0,0,0];
  private sub!: Subscription;

  ngOnInit() {
    // Set initial time immediately (no interval yet)
    this.update();
  }

  ngAfterViewInit() {
    // Start the interval only AFTER the view is fully rendered
    setTimeout(() => {
      this.sub = interval(1000).subscribe(() => this.update());
    }, 100); // small delay to ensure render cycle completes
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  private update() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2,'0');
    const mm = String(now.getMinutes()).padStart(2,'0');
    const ss = String(now.getSeconds()).padStart(2,'0');
    this.digits = [...hh, ...mm, ...ss].map(c => +c);
  }

  trackByIndex(index: number, item: number): number {
    return index;
  }
}
