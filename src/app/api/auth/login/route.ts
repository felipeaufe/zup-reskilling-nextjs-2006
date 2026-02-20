import { createSession } from '@/core/auth/lib/session';
import { NextResponse } from 'next/server';

// Mock de usuário
const MOCK_USER = {
  id: '1',
  name: 'Felipe Augusto',
  email: 'felipe.feitosa@zup.com',
};

export async function POST(req: Request) {
  const { email, password } = await req.json();

  // Mock simples
  if (email === 'felipe.feitosa@zup.com' && password === '123456') {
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
