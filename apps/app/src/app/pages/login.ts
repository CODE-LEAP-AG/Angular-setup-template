import { ChangeDetectionStrategy, Component } from '@angular/core';
import { provideTranslocoScope, TranslocoDirective } from '@jsverse/transloco';
import { NgpButton } from 'ng-primitives/button';
import { NgpFormField, NgpLabel } from 'ng-primitives/form-field';
import { NgpInput } from 'ng-primitives/input';
import { NgpSeparator } from 'ng-primitives/separator';

@Component({
  selector: 'app-login',
  providers: [provideTranslocoScope('login')],
  imports: [
    TranslocoDirective,
    NgpButton,
    NgpFormField,
    NgpLabel,
    NgpInput,
    NgpSeparator,
  ],
  template: `
    <ng-container *transloco="let t">
      <div class="flex min-h-screen items-center justify-center bg-gray-50">
        <div class="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
          <h1 class="mb-6 text-center text-2xl font-bold text-gray-900">
            {{ t('login.title') }}
          </h1>

          <form (ngSubmit)="onSubmit()" class="space-y-4">
            <div ngpFormField>
              <label
                ngpLabel
                for="email"
                class="block text-sm font-medium text-gray-700"
                >{{ t('login.email') }}</label
              >
              <input
                ngpInput
                id="email"
                type="email"
                [placeholder]="t('login.emailPlaceholder')"
                class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 data-autofill:bg-yellow-50"
              />
            </div>

            <div ngpFormField>
              <label
                ngpLabel
                for="password"
                class="block text-sm font-medium text-gray-700"
                >{{ t('login.password') }}</label
              >
              <input
                ngpInput
                id="password"
                type="password"
                [placeholder]="t('login.passwordPlaceholder')"
                class="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <button
              ngpButton
              type="submit"
              class="w-full rounded-md bg-blue-600 px-4 py-2 text-white data-hover:bg-blue-700 data-focus-visible:outline-none data-focus-visible:ring-2 data-focus-visible:ring-blue-500 data-focus-visible:ring-offset-2 data-press:bg-blue-800 data-disabled:opacity-50"
            >
              {{ t('login.submit') }}
            </button>
          </form>

          <div ngpSeparator class="my-6 border-t border-gray-200"></div>

          <p class="text-center text-sm text-gray-500">
            {{ t('login.noAccount') }}
          </p>
        </div>
      </div>
    </ng-container>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Login {
  onSubmit() {
    // TODO: implement authentication logic
  }
}

export default Login;
