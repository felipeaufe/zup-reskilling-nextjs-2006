jest.mock('next/navigation', () => ({ redirect: jest.fn() }));

import { redirect as _redirect } from 'next/navigation';
import { authLogin, authLogout, getClientSession } from './index';

const ORIGINAL_FETCH = globalThis.fetch;

describe('auth index', () => {
  const redirect = _redirect;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = ORIGINAL_FETCH;
    jest.useRealTimers();
  });

  describe('authLogin', () => {
    it('should call fetch with correct payload and resolve on ok response', async () => {
      const email = 'a@a.com';
      const password = 'pass';
      globalThis.fetch = jest
        .fn()
        .mockResolvedValue({ ok: true, statusText: '' });

      jest.useFakeTimers();
      await expect(authLogin({ email, password })).resolves.toBeUndefined();

      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/api/auth/login',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ email, password }),
        })
      );

      jest.runAllTimers();
      expect(redirect).toHaveBeenCalledWith('/');
    });

    it('should throw when response is not ok', async () => {
      const email = 'a@a.com';
      const password = 'pass';

      globalThis.fetch = jest
        .fn()
        .mockResolvedValue({ ok: false, statusText: 'Unauthorized' });

      await expect(authLogin({ email, password })).rejects.toThrow(
        'Unauthorized'
      );
    });
  });

  describe('authLogout', () => {
    it('should call fetch /api/auth/logout and resolve on ok', async () => {
      globalThis.fetch = jest
        .fn()
        .mockResolvedValue({ ok: true, statusText: '' });

      jest.useFakeTimers();
      await expect(authLogout()).resolves.toBeUndefined();

      expect(globalThis.fetch).toHaveBeenCalledWith(
        '/api/auth/logout',
        expect.objectContaining({ method: 'POST' })
      );

      jest.runAllTimers();
      expect(redirect).toHaveBeenCalledWith('/login');
    });

    it('should throw when logout response is not ok', async () => {
      globalThis.fetch = jest
        .fn()
        .mockResolvedValue({ ok: false, statusText: 'Bad' });

      await expect(authLogout()).rejects.toThrow('Bad');
    });
  });

  describe('getClientSession', () => {
    it('should return user from response json when ok', async () => {
      const mockUser = { id: '1', name: 'User' };

      globalThis.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ user: mockUser }),
      });

      await expect(getClientSession()).resolves.toEqual(mockUser);
    });

    it('should throw when response not ok', async () => {
      globalThis.fetch = jest.fn().mockResolvedValue({ ok: false });

      await expect(getClientSession()).rejects.toThrow('Erro ao buscar sessão');
    });
  });
});
