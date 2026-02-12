import { createInjectionToken } from 'ngxtension/create-injection-token';

export type Environment = {
  tokenKey: string;
  apiPath: string;
};

export const [injectEnvironment, provideEnvironment] = createInjectionToken(
  () =>
    <Environment>{
      tokenKey: import.meta.env?.VITE_TOKEN_KEY ?? '',
      apiPath: import.meta.env?.VITE_API_PATH ?? '',
    },
);
