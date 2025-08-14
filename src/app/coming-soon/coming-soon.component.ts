import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="hero-section">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Something Amazing is Coming Soon!</h1>
          <p class="hero-subtitle">
            We're working hard to bring you something incredible. 
            Stay tuned for updates and be the first to know when we launch.
          </p>
          <div class="countdown-container">
            <div class="countdown-item">
              <span class="countdown-number">{{ days }}</span>
              <span class="countdown-label">Days</span>
            </div>
            <div class="countdown-item">
              <span class="countdown-number">{{ hours }}</span>
              <span class="countdown-label">Hours</span>
            </div>
            <div class="countdown-item">
              <span class="countdown-number">{{ minutes }}</span>
              <span class="countdown-label">Minutes</span>
            </div>
            <div class="countdown-item">
              <span class="countdown-number">{{ seconds }}</span>
              <span class="countdown-label">Seconds</span>
            </div>
          </div>
          <div class="cta-section">
            <a routerLink="/contact" class="btn btn-primary">Get Notified</a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero-section {
      min-height: 80vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: white;
    }

    .hero-content {
      max-width: 800px;
      padding: 2rem;
    }

    .hero-title {
      font-size: 3.5rem;
      margin-bottom: 1.5rem;
      font-weight: 700;
      line-height: 1.2;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      margin-bottom: 3rem;
      opacity: 0.9;
      line-height: 1.6;
    }

    .countdown-container {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-bottom: 3rem;
    }

    .countdown-item {
      background: rgba(255, 255, 255, 0.1);
      padding: 1.5rem;
      border-radius: 10px;
      backdrop-filter: blur(10px);
      min-width: 100px;
    }

    .countdown-number {
      display: block;
      font-size: 2.5rem;
      font-weight: bold;
      margin-bottom: 0.5rem;
    }

    .countdown-label {
      font-size: 0.9rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      opacity: 0.8;
    }

    .btn-primary {
      background-color: #ff6b6b;
      padding: 15px 30px;
      font-size: 1.1rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .btn-primary:hover {
      background-color: #ff5252;
      transform: translateY(-2px);
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }

      .countdown-container {
        flex-wrap: wrap;
        gap: 1rem;
      }

      .countdown-item {
        min-width: 80px;
        padding: 1rem;
      }

      .countdown-number {
        font-size: 2rem;
      }
    }
  `]
})
export class ComingSoonComponent {
  days = 30;
  hours = 12;
  minutes = 45;
  seconds = 23;

  constructor() {
    this.startCountdown();
  }

  private startCountdown() {
    setInterval(() => {
      if (this.seconds > 0) {
        this.seconds--;
      } else if (this.minutes > 0) {
        this.minutes--;
        this.seconds = 59;
      } else if (this.hours > 0) {
        this.hours--;
        this.minutes = 59;
        this.seconds = 59;
      } else if (this.days > 0) {
        this.days--;
        this.hours = 23;
        this.minutes = 59;
        this.seconds = 59;
      }
    }, 1000);
  }
}