import { inject, Injectable, Provider } from '@angular/core';
import { Log, provideLog } from '@app/inject-tokens/log';

@Injectable()
export class LogFromConsole implements Log {
  error = (error: unknown) => {
    console.error(error);
    return Promise.resolve();
  };
  warn = (warn: unknown) => {
    console.warn(warn);
    return Promise.resolve();
  };
  info = (info: unknown) => {
    console.info(info);
    return Promise.resolve();
  };
}

export const provideLogFromConsole = (): Provider[] => [
  LogFromConsole,
  provideLog(() => inject(LogFromConsole)),
];
