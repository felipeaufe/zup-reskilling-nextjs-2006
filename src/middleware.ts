import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const {
    cookies,
    nextUrl: { pathname },
  } = request;

  const session = cookies.get('session');
  const isPublicRoute = pathname.startsWith('/login');

  // Permite acesso a recursos estáticos, rotas de API e arquivos (ex: .css, .js, .png)
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Redireciona para login se não autenticado e tentando acessar rota protegida
  if (!isPublicRoute && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redireciona para home se autenticado e tentando acessar rota pública
  if (isPublicRoute && session) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Permite acesso normal para todas as outras situações
  return NextResponse.next();
}

export const config = {};
