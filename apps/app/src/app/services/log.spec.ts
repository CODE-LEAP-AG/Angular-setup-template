import { ErrorHandler } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  GlobalLogErrorHandler,
  provideGlobalErrorHandler,
} from '@app/inject-tokens/log';
import { LogFromConsole, provideLogFromConsole } from '@app/services/log';

describe('LogFromConsole', () => {
  let service: LogFromConsole;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideLogFromConsole()],
    });
    service = TestBed.inject(LogFromConsole);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call console.error', async () => {
    const spy = vi.spyOn(console, 'error').mockReturnValue(undefined);
    await service.error('test error');
    expect(spy).toHaveBeenCalledWith('test error');
  });

  it('should call console.warn', async () => {
    const spy = vi.spyOn(console, 'warn').mockReturnValue(undefined);
    await service.warn('test warn');
    expect(spy).toHaveBeenCalledWith('test warn');
  });

  it('should call console.info', async () => {
    const spy = vi.spyOn(console, 'info').mockReturnValue(undefined);
    await service.info('test info');
    expect(spy).toHaveBeenCalledWith('test info');
  });
});

describe('GlobalLogErrorHandler', () => {
  let handler: ErrorHandler;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideLogFromConsole(), provideGlobalErrorHandler()],
    });
    handler = TestBed.inject(ErrorHandler);
  });

  it('should be a GlobalLogErrorHandler', () => {
    expect(handler).toBeInstanceOf(GlobalLogErrorHandler);
  });

  it('should delegate errors to the log service', () => {
    const spy = vi.spyOn(console, 'error').mockReturnValue(undefined);
    handler.handleError('some error');
    expect(spy).toHaveBeenCalledWith('some error');
  });
});
