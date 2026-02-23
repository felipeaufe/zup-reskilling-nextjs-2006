import type { SessionUser } from '../core/auth/lib/session-user.type';

// Usuário mock compartilhado para rotas de auth
export const MOCK_USER: SessionUser = {
  id: '1',
  name: 'Felipe Augusto',
  email: 'felipe.feitosa@zup.com',
  phone: '47 99999-9999',
  birthDate: '1990-11-01',
  password: '123456', // Apenas para simulação
};
