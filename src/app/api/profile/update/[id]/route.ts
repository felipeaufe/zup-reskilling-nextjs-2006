import { MOCK_USER } from '@/mocks/mock-user';
import { createSession } from '@/core/auth/lib/session';
import { NextResponse } from 'next/server';
import type { SessionUser } from '@/core/auth/lib/session-user.type';

export async function PUT(req: Request) {
  const updates = (await req.json()) as Partial<SessionUser>;

  // Atualiza apenas campos permitidos
  const allowed = Object.keys(MOCK_USER).filter((key) => key !== 'id');

  for (const key of allowed) {
    if (key in updates) {
      (MOCK_USER as Record<string, any>)[key] = (
        updates as Record<string, any>
      )[key];
    }
  }

  // Renova sessão com dados atualizados
  const session = createSession(MOCK_USER);
  const res = NextResponse.json({ ok: true, user: MOCK_USER });
  res.cookies.set('session', session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });

  return res;
}
