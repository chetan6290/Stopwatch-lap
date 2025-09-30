import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],  // enables *ngFor
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  time: number = 0;
  formattedTime: string = '00:00:00';
  interval: any;
  laps: string[] = [];

  start() {
    if (!this.interval) {
      this.interval = setInterval(() => {
        this.time++;
        this.updateTime();
      }, 1000);
    }
  }

  stop() {
    clearInterval(this.interval);
    this.interval = null;
  }

  reset() {
    this.stop();
    this.time = 0;
    this.laps = [];
    this.updateTime();
  }

  lap() {
    this.laps.push(this.formattedTime);
  }

  updateTime() {
    const hours = Math.floor(this.time / 3600);
    const minutes = Math.floor((this.time % 3600) / 60);
    const seconds = this.time % 60;
    this.formattedTime =
      `${hours.toString().padStart(2, '0')}:` +
      `${minutes.toString().padStart(2, '0')}:` +
      `${seconds.toString().padStart(2, '0')}`;
  }
}
