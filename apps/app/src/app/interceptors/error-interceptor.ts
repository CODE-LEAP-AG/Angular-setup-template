import { HttpInterceptorFn, HttpStatusCode } from '@angular/common/http';
import { injectAuth } from '@auth';
import { throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = injectAuth();
  return next(req).pipe(
    catchError((err) => {
      const status: HttpStatusCode = err?.status;
      switch (status) {
        case HttpStatusCode.Forbidden:
          auth.logout();
          break;
      }
      return throwError(() => err);
    }),
  );
};
