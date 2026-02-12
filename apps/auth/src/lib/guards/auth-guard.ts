import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { injectAuth } from '../inject-tokens/auth';

export const authGuard =
  (fallback = '/login'): CanActivateFn =>
  async () => {
    const auth = injectAuth();
    const router = inject(Router);
    const isAuthen = await auth.doAuth();

    return isAuthen ? true : router.parseUrl(fallback);
  };
