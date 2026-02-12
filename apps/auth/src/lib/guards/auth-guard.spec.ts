import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, UrlTree } from '@angular/router';
import { provideAuth } from '../inject-tokens/auth';
import { GeneralAuth } from '../models/auth';
import { authGuard } from './auth-guard';

const createMockAuth = (authenticated: boolean): GeneralAuth => ({
  accessToken: signal(authenticated ? 'token' : undefined),
  isExpired: signal(!authenticated),
  doAuth: () => Promise.resolve(authenticated),
  logout: () => Promise.resolve(true),
});

describe('authGuard', () => {
  const runGuard = (authenticated: boolean, fallback?: string) => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideAuth(() => createMockAuth(authenticated)),
      ],
    });

    return TestBed.runInInjectionContext(() => {
      const guard = authGuard(fallback);
      return guard({} as any, {} as any);
    });
  };

  it('should allow access when authenticated', async () => {
    const result = await runGuard(true);
    expect(result).toBe(true);
  });

  it('should redirect to /login when not authenticated', async () => {
    const result = await runGuard(false);
    expect(result).toBeInstanceOf(UrlTree);
    expect((result as UrlTree).toString()).toBe('/login');
  });

  it('should redirect to custom fallback path', async () => {
    const result = await runGuard(false, '/custom');
    expect(result).toBeInstanceOf(UrlTree);
    expect((result as UrlTree).toString()).toBe('/custom');
  });
});
