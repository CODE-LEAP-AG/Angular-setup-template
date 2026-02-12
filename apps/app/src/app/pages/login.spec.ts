import { ComponentFixture, TestBed } from '@angular/core/testing';
import Login from './login';
import { getTranslocoTestingModule } from '@ui/testing';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login, getTranslocoTestingModule()],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have onSubmit method', () => {
    expect(component.onSubmit).toBeDefined();
  });
});
