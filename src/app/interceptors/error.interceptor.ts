
import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';

import { LoggerService } from '../services/logger.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const logger = inject(LoggerService);

  return next(req).pipe(

    catchError((error: unknown) => {

      if (error instanceof HttpErrorResponse) {

        switch (error.status) {

          case 0:
            logger.error('Backend unavailable or network error', error);
            break;

          case 400:
            logger.warn('Bad Request', error);
            break;

          case 401:
            logger.warn('Unauthorized access', error);
            break;

          case 403:
            logger.warn('Forbidden access', error);
            break;

          case 404:
            logger.warn('Resource not found', error);
            break;

          case 409:
            logger.warn('Conflict detected', error);
            break;

          case 500:
            logger.error('Internal Server Error', error);
            break;

          default:
            logger.error(`HTTP Error ${error.status}`, error);
        }

      } else {

        logger.error('Unexpected application error', error);

      }

      return throwError(() => error);

    })

  );
};
