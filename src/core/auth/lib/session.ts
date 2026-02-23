import 'server-only';

import { cookies } from 'next/headers';
import type { SessionUser } from './session-user.type';

export function createSession(user: SessionUser) {
  const encoded = Buffer.from(JSON.stringify(user)).toString('base64');

  return encoded;
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get('session')?.value;

  if (!session) return null;

  try {
    const decoded = Buffer.from(session, 'base64').toString();
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}
