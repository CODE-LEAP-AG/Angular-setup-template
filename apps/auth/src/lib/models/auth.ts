import { Signal } from '@angular/core';
export type GeneralAuth = {
  readonly accessToken: Signal<string | undefined>;
  readonly isExpired: Signal<boolean>;
  readonly doAuth: () => Promise<boolean>;
  readonly logout: () => Promise<boolean>;
};
