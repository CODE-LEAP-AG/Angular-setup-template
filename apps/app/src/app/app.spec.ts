import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { appRoutes } from './app.routes';
import { provideRouter, Router } from '@angular/router';
import { getTranslocoTestingModule } from '@ui/testing';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(appRoutes)],
      imports: [App, getTranslocoTestingModule() ],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to simple page', async () => {
    const router = TestBed.inject(Router);
    await router.navigate(['']);
    expect(router.routerState.snapshot.url).toBe('/');
  });
});
