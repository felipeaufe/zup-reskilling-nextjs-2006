import { createSession } from '@/core/auth/lib/session';
import { NextResponse } from 'next/server';
import { MOCK_USER } from '@/mocks/mock-user';

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // Mock simples
  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    const response = NextResponse.json({ ok: true, user: MOCK_USER });
    const session = createSession(MOCK_USER);

    response.cookies.set('session', session, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });

    return response;
  }

  return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
}
