import { computed, inject, Injectable, Provider } from '@angular/core';
import { GeneralAuth, provideAuth } from '@auth';
import { injectLocalStorage } from 'ngxtension/inject-local-storage';
import { injectEnvironment } from '@app/inject-tokens/environment';
import { isValid } from 'date-fns/isValid';
import { isAfter } from 'date-fns/isAfter';

export type LocalUserInfo = {
  accessToken: string;
  expiryAt: string;
};

@Injectable()
export class LocalAuth implements GeneralAuth {
  private readonly env = injectEnvironment();
  readonly localUser = injectLocalStorage<LocalUserInfo>(this.env.tokenKey, {
    parse: JSON.parse,
  });
  readonly accessToken = computed(() => this.localUser()?.accessToken);
  readonly isExpired = computed(() => {
    const expiryAt = this.localUser()?.expiryAt;
    if (!expiryAt) return true;
    const date = new Date(expiryAt);
    return !isValid(date) || isAfter(new Date(), date);
  });
  readonly doAuth = () => Promise.resolve(false);
  readonly logout = () => {
    this.localUser.set(undefined);
    return Promise.resolve(true);
  };
}

export const provideLocalAuth = (): Provider[] => [
  LocalAuth,
  provideAuth(() => inject(LocalAuth)),
];
