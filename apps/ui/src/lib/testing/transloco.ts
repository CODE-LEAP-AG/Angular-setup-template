import { TranslocoTestingModule } from '@jsverse/transloco';

export const  getTranslocoTestingModule = (langs: string[] = ['en']) => {
  return TranslocoTestingModule.forRoot({
    langs: langs.map(lang => ({[lang]: {}})).reduce((acc, curr) => ({...acc, ...curr}), {}),
  });
};