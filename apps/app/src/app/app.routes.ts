import { Route } from '@angular/router';
import { authGuard } from '@auth';
import { provideTranslocoScope } from '@jsverse/transloco';

export const appRoutes: Route[] = [
  {
    path: '',
    canActivate: [authGuard()],
    loadComponent: () => import('@app/pages/home'),
  },
  {
    path: 'login',
    loadComponent: () => import('@app/pages/login'),
    providers: [provideTranslocoScope('login')],
  },
  {
    path: 'error',
    loadComponent: () => import('@app/pages/server-error'),
    providers: [provideTranslocoScope('serverError')],
  },
  {
    path: '**',
    loadComponent: () => import('@app/pages/not-found'),
    providers: [provideTranslocoScope('notFound')],
  },
];
