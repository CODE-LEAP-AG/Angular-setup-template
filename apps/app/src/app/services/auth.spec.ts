import { TestBed } from '@angular/core/testing';
import { LocalAuth, provideLocalAuth } from './auth';

describe('LocalAuth', () => {
  let service: LocalAuth;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideLocalAuth()],
    });
    service = TestBed.inject(LocalAuth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should resolve doAuth to false', async () => {
    const result = await service.doAuth();
    expect(result).toBe(false);
  });

  it('should resolve logout to true', async () => {
    const result = await service.logout();
    expect(result).toBe(true);
  });

  it('should return undefined accessToken when no user', () => {
    expect(service.accessToken()).toBeUndefined();
  });

  it('should be expired when no user is set', () => {
    expect(service.isExpired()).toBe(true);
  });

  it('should clear localUser on logout', async () => {
    await service.logout();
    expect(service.localUser()).toBeUndefined();
  });

  it('should be expired when expiryAt is invalid', () => {
    service.localUser.set({ accessToken: 'token', expiryAt: 'invalid-date' });
    expect(service.isExpired()).toBe(true);
  });

  it('should be expired when expiryAt is in the past', () => {
    service.localUser.set({
      accessToken: 'token',
      expiryAt: '2000-01-01T00:00:00Z',
    });
    expect(service.isExpired()).toBe(true);
  });

  it('should not be expired when expiryAt is in the future', () => {
    service.localUser.set({
      accessToken: 'token',
      expiryAt: '2099-01-01T00:00:00Z',
    });
    expect(service.isExpired()).toBe(false);
  });

  it('should return accessToken when user is set', () => {
    service.localUser.set({
      accessToken: 'my-token',
      expiryAt: '2099-01-01T00:00:00Z',
    });
    expect(service.accessToken()).toBe('my-token');
  });
});
