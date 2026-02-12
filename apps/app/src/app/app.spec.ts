import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { GeneralAuth, provideAuth } from '@auth';
import { getTranslocoTestingModule } from '@ui/testing';
import { App } from './app';
import { appRoutes } from './app.routes';
import { provideLocalAuth } from '@app/services/auth';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(appRoutes), provideLocalAuth()],
      imports: [App, getTranslocoTestingModule()],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should redirect to login when not authenticated', async () => {
    await router.navigate(['']);
    await fixture.whenStable();
    expect(router.url).toBe('/login');
  });

  it('should navigate to login page', async () => {
    await router.navigate(['/login']);
    await fixture.whenStable();
    expect(router.url).toBe('/login');
  });

  it('should navigate to error page', async () => {
    await router.navigate(['/error']);
    await fixture.whenStable();
    expect(router.url).toBe('/error');
  });

  it('should navigate to not-found for unknown routes', async () => {
    await router.navigate(['/nonexistent']);
    await fixture.whenStable();
    expect(router.url).toBe('/nonexistent');
  });
});

describe('App (authenticated)', () => {
  let fixture: ComponentFixture<App>;
  let router: Router;

  const mockAuth: GeneralAuth = {
    accessToken: signal('token'),
    isExpired: signal(false),
    doAuth: () => Promise.resolve(true),
    logout: () => Promise.resolve(true),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(appRoutes), provideAuth(() => mockAuth)],
      imports: [App, getTranslocoTestingModule()],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('should navigate to home when authenticated', async () => {
    await router.navigate(['']);
    await fixture.whenStable();
    expect(router.url).toBe('/');
  });
});
