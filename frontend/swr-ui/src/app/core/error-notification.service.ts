import { Injectable, signal } from '@angular/core';

export interface ErrorNotification {
  message: string;
  timestamp: number;
}

@Injectable({ providedIn: 'root' })
export class ErrorNotificationService {
  private static readonly DISPLAY_DURATION_MS = 5000;

  readonly currentError = signal<ErrorNotification | null>(null);

  show(message: string): void {
    this.currentError.set({ message, timestamp: Date.now() });

    setTimeout(() => {
      this.dismiss();
    }, ErrorNotificationService.DISPLAY_DURATION_MS);
  }

  dismiss(): void {
    this.currentError.set(null);
  }
}
