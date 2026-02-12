import { createInjectionToken } from 'ngxtension/create-injection-token';

export type Environment = {
  tokenKey: string;
};

export const [injectEnvironment, provideEnvironment] = createInjectionToken(
  () =>
    <Environment>{
      /* v8 ignore next -- Vite compile-time env substitution */
      tokenKey: import.meta.env?.VITE_TOKEN_KEY ?? '',
    },
);
