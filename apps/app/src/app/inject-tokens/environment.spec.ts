import { TestBed } from '@angular/core/testing';
import { injectEnvironment, provideEnvironment } from './environment';

describe('Environment', () => {
  it('should provide default environment from import.meta.env', () => {
    TestBed.configureTestingModule({});
    const env = TestBed.runInInjectionContext(() => injectEnvironment());
    expect(env).toBeDefined();
    expect(typeof env.tokenKey).toBe('string');
  });

  it('should allow overriding with provideEnvironment', () => {
    TestBed.configureTestingModule({
      providers: [
        provideEnvironment(() => ({ tokenKey: 'custom-key', apiPath: '' })),
      ],
    });
    const env = TestBed.runInInjectionContext(() => injectEnvironment());
    expect(env.tokenKey).toBe('custom-key');
  });
});
