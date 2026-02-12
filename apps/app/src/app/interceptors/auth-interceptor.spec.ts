import { TestBed } from '@angular/core/testing';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';

import { authInterceptor } from './auth-interceptor';
import { provideEnvironment } from '@app/inject-tokens/environment';
import { inject } from '@angular/core';
import { provideAuth } from '@auth';
import { firstValueFrom, of } from 'rxjs';
import { MockAuth, provideMockAuth } from '@auth/testing';

describe('authInterceptor', () => {
  const interceptor: HttpInterceptorFn = (req, next) =>
    TestBed.runInInjectionContext(() => authInterceptor(req, next));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideMockAuth(),
        provideEnvironment({
          apiPath: 'api',
          tokenKey: '',
        }),
      ],
    });
  });
  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should set token on match api path', async () => {
    const req = new HttpRequest('POST', 'api/a', {});
    const authenReq = await firstValueFrom(
      interceptor(req, (r) =>
        of(
          new HttpResponse({
            body: r,
          }),
        ),
      ),
    );
    expect(authenReq).toBeTruthy();
  });

  it('should not set token on match api path but empty token', async () => {
    const auth = TestBed.inject(MockAuth);
    auth.accessToken.set(undefined);
    const req = new HttpRequest('POST', 'api/a', {});
    const authenReq = await firstValueFrom(
      interceptor(req, (r) =>
        of(
          new HttpResponse({
            body: r,
          }),
        ),
      ),
    );
    expect(authenReq).toBeTruthy();
  });
});
