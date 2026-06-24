import { Component, inject } from '@angular/core';
import { ErrorNotificationService } from './error-notification.service';

@Component({
  selector: 'app-error-notification',
  standalone: true,
  template: `
    @if (errorService.currentError(); as error) {
      <div class="error-toast" role="alert" aria-live="assertive">
        <span class="error-message">{{ error.message }}</span>
        <button class="dismiss-btn" (click)="errorService.dismiss()" aria-label="Dismiss">&times;</button>
      </div>
    }
  `,
  styles: [`
    .error-toast {
      position: fixed;
      top: 1rem;
      right: 1rem;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: #d32f2f;
      color: #fff;
      border-radius: 6px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      font-size: 0.875rem;
      max-width: 420px;
      animation: slideIn 0.2s ease-out;
    }

    .dismiss-btn {
      background: none;
      border: none;
      color: #fff;
      font-size: 1.25rem;
      cursor: pointer;
      padding: 0 0.25rem;
      line-height: 1;
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `]
})
export class ErrorNotificationComponent {
  protected readonly errorService = inject(ErrorNotificationService);
}
