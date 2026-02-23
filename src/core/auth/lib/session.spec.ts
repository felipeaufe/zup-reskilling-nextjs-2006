jest.mock('server-only', () => ({}));
jest.mock('next/headers', () => ({ cookies: jest.fn() }));

import { cookies } from 'next/headers';
import { createSession, getSession } from './session';

describe('session lib', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a base64 encoded session from user object', () => {
    const user = { id: '1', name: 'Tester' };

    const encoded = createSession(user as any);

    const expected = Buffer.from(JSON.stringify(user)).toString('base64');
    expect(encoded).toBe(expected);
  });

  it('should return parsed user when session cookie exists', async () => {
    const user = { id: '2', name: 'CookieUser' };
    const encoded = Buffer.from(JSON.stringify(user)).toString('base64');

    (cookies as jest.Mock).mockResolvedValue({
      get: (name: string) => ({ value: encoded }),
    });

    const result = await getSession();

    expect(result).toEqual(user);
  });

  it('should return null when no session cookie', async () => {
    (cookies as jest.Mock).mockResolvedValue({
      get: (name: string) => undefined,
    });

    const result = await getSession();

    expect(result).toBeNull();
  });

  it('should return null when session cookie is invalid', async () => {
    (cookies as jest.Mock).mockResolvedValue({
      get: (name: string) => ({ value: 'not-a-valid-base64' }),
    });

    const result = await getSession();

    expect(result).toBeNull();
  });
});
