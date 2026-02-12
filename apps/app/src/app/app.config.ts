import {
  ApplicationConfig,
  isDevMode,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withRouterConfig,
} from '@angular/router';
import { appRoutes } from '@app/app.routes';
import { provideTransloco } from '@jsverse/transloco';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TranslocoHttpLoader } from '@app/transloco';
import { provideTranslocoLocale } from '@jsverse/transloco-locale';
import { provideLocalAuth } from '@app/services/auth';
import { provideLogFromConsole } from '@app/services/log';
import { provideGlobalErrorHandler } from '@app/inject-tokens/log';
import { authInterceptor } from '@app/interceptors/auth-interceptor';
import { errorInterceptor } from '@app/interceptors/error-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideGlobalErrorHandler(),
    provideLocalAuth(),
    provideLogFromConsole(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      appRoutes,
      withComponentInputBinding(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      withRouterConfig({
        paramsInheritanceStrategy: 'always',
      }),
    ),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    provideTransloco({
      config: {
        availableLangs: ['en', 'es'],
        defaultLang: 'en',
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
    provideTranslocoLocale(),
    provideZonelessChangeDetection(),
  ],
};
