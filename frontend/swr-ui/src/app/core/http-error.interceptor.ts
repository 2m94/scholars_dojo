import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErrorNotificationService } from './error-notification.service';

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const errorNotification = inject(ErrorNotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let userMessage: string;

      switch (error.status) {
        case 0:
          userMessage = 'Unable to connect to the server. Please check your internet connection.';
          break;
        case 401:
          userMessage = 'Your session has expired. Please log in again.';
          break;
        case 403:
          userMessage = 'You do not have permission to perform this action.';
          break;
        case 404:
          userMessage = 'The requested resource was not found.';
          break;
        case 422:
          userMessage = 'The submitted data is invalid. Please review and try again.';
          break;
        case 500:
          userMessage = 'A server error occurred. Please try again later.';
          break;
        default:
          userMessage = `An error occurred (${error.status}). Please try again.`;
      }

      console.error(
        `[HTTP ${error.status}] ${req.method} ${req.url}`,
        error.error ?? error.message
      );

      errorNotification.show(userMessage);

      return throwError(() => error);
    })
  );
};
