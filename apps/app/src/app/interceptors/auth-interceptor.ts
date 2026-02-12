import { HttpInterceptorFn } from '@angular/common/http';
import { injectEnvironment } from '@app/inject-tokens/environment';
import { injectAuth } from '@auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = injectAuth();
  const access_token = auth.accessToken();

  const env = injectEnvironment();
  if (req.url.startsWith(env.apiPath) && access_token) {
    req = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${access_token}`),
    });
  }
  return next(req);
};
