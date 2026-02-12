import { createNoopInjectionToken } from 'ngxtension/create-injection-token';
import { GeneralAuth } from '../models/auth';

export const [injectAuth, provideAuth] =
  createNoopInjectionToken<GeneralAuth>('Authentication');
