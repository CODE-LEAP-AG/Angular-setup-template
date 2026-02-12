import { TestBed } from '@angular/core/testing';
import {
  HttpHeaders,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
  HttpStatusCode,
} from '@angular/common/http';

import { errorInterceptor } from './error-interceptor';
import { MockAuth, provideMockAuth } from '@auth/testing';
import { firstValueFrom } from 'rxjs/internal/firstValueFrom';
import { throwError } from 'rxjs';

describe('errorInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) =>
    TestBed.runInInjectionContext(() => errorInterceptor(req, next));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideMockAuth()],
    });
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should be logout on Forbidden', async () => {
    const auth = TestBed.inject(MockAuth);
    const logout = vi.spyOn(auth, 'logout');
    const errorRes = new HttpResponse({
      headers: new HttpHeaders(''),
      status: HttpStatusCode.Forbidden,
    });
    let hasError = false;
    try {
      await firstValueFrom(
        interceptor(new HttpRequest('POST', 'api/a', {}), () => {
          return throwError(() => errorRes);
        }),
      );
    } catch (error) {
      hasError = !!error;
    }
    expect(hasError).toBeTruthy();
    expect(logout).toHaveBeenCalled();
  });
});
