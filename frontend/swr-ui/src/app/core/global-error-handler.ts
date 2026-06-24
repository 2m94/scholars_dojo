import { ErrorHandler, Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorNotificationService } from './error-notification.service';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private readonly errorNotification = inject(ErrorNotificationService);

  handleError(error: unknown): void {
    if (error instanceof HttpErrorResponse) {
      this.handleHttpError(error);
    } else if (error instanceof Error) {
      this.handleClientError(error);
    } else {
      this.handleUnknownError(error);
    }
  }

  private handleHttpError(error: HttpErrorResponse): void {
    const message = this.getHttpErrorMessage(error);
    console.error('[HTTP Error]', error.status, error.url, error.message);
    this.errorNotification.show(message);
  }

  private handleClientError(error: Error): void {
    console.error('[Application Error]', error.message, error.stack);
    this.errorNotification.show('An unexpected error occurred. Please try again.');
  }

  private handleUnknownError(error: unknown): void {
    console.error('[Unknown Error]', error);
    this.errorNotification.show('An unexpected error occurred. Please try again.');
  }

  private getHttpErrorMessage(error: HttpErrorResponse): string {
    switch (error.status) {
      case 0:
        return 'Unable to connect to the server. Please check your internet connection.';
      case 401:
        return 'Your session has expired. Please log in again.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'The requested resource was not found.';
      case 422:
        return 'The submitted data is invalid. Please review and try again.';
      case 500:
        return 'A server error occurred. Please try again later.';
      default:
        return `An error occurred (${error.status}). Please try again.`;
    }
  }
}
