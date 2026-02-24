import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { provideTranslocoScope, TranslocoDirective } from '@jsverse/transloco';
import { NgpButton } from 'ng-primitives/button';
import { NgpSeparator } from 'ng-primitives/separator';

@Component({
  selector: 'app-server-error',
  imports: [RouterLink, TranslocoDirective, NgpButton, NgpSeparator],
  providers: [provideTranslocoScope('serverError')],
  template: `
    <ng-container *transloco="let t">
      <div
        class="flex min-h-screen flex-col items-center justify-center bg-gray-50 text-center"
      >
        <h1 class="text-9xl font-bold text-gray-300">500</h1>
        <p class="mt-4 text-2xl font-semibold text-gray-700">
          {{ t('serverError.title') }}
        </p>
        <div ngpSeparator class="my-4 w-16 border-t border-gray-300"></div>
        <p class="text-gray-500">{{ t('serverError.description') }}</p>
        <a
          ngpButton
          routerLink="/"
          class="mt-6 inline-block rounded-md bg-blue-600 px-6 py-2 text-white data-hover:bg-blue-700 data-focus-visible:outline-none data-focus-visible:ring-2 data-focus-visible:ring-blue-500 data-focus-visible:ring-offset-2 data-press:bg-blue-800"
        >
          {{ t('serverError.goHome') }}
        </a>
      </div>
    </ng-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class ServerError {}

export default ServerError;
