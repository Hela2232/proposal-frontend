
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoggerService {

  info(message: string, data?: unknown): void {
    console.info(
      '[INFO]',
      new Date().toISOString(),
      message,
      data ?? ''
    );
  }

  warn(message: string, data?: unknown): void {
    console.warn(
      '[WARNING]',
      new Date().toISOString(),
      message,
      data ?? ''
    );
  }

  error(message: string, data?: unknown): void {
    console.error(
      '[ERROR]',
      new Date().toISOString(),
      message,
      data ?? ''
    );
  }

  debug(message: string, data?: unknown): void {
    console.debug(
      '[DEBUG]',
      new Date().toISOString(),
      message,
      data ?? ''
    );
  }
}
