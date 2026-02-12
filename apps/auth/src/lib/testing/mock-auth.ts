import { inject, Injectable, Provider, signal } from '@angular/core';
import { GeneralAuth } from '../models/auth';
import { provideAuth } from '../inject-tokens/auth';

@Injectable()
export class MockAuth implements GeneralAuth {
  accessToken = signal<string | undefined>('access_token');
  isExpired = signal(false);
  doAuth = () => Promise.resolve(true);
  logout = () => Promise.resolve(true);
}

export const provideMockAuth = (): Provider[] => [
  MockAuth,
  provideAuth(() => inject(MockAuth)),
];
