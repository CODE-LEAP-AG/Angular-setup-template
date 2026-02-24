import { Route } from '@angular/router';
import { authGuard } from '@auth';

export const appRoutes: Route[] = [
  {
    path: '',
    canActivate: [authGuard()],
    loadComponent: () => import('@app/pages/home'),
  },
  {
    path: 'login',
    loadComponent: () => import('@app/pages/login'),
  },
  {
    path: 'error',
    loadComponent: () => import('@app/pages/server-error'),
  },
  {
    path: '**',
    loadComponent: () => import('@app/pages/not-found'),
  },
];
