import { ErrorHandler, Provider } from '@angular/core';
import { createNoopInjectionToken } from 'ngxtension/create-injection-token';

export type Log = {
  readonly error: (message: unknown) => Promise<void>;
  readonly warn: (message: unknown) => Promise<void>;
  readonly info: (message: unknown) => Promise<void>;
};

export const [injectLog, provideLog] = createNoopInjectionToken<Log>('LOG');

export class GlobalLogErrorHandler implements ErrorHandler {
  private readonly log = injectLog();
  handleError(error: unknown): void {
    this.log.error(error);
  }
}

export const provideGlobalErrorHandler = (): Provider[] => [
  {
    provide: ErrorHandler,
    useClass: GlobalLogErrorHandler,
  },
];
