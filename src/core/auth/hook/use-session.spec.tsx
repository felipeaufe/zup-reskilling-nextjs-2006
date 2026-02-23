import { render, screen, waitFor } from '@testing-library/react';
import { useSession } from './use-session';

// Mock do módulo pai que exporta getClientSession
jest.mock('../', () => ({ getClientSession: jest.fn() }));
const { getClientSession } = require('..');
const mockGetClientSession = getClientSession as jest.Mock;

function TestComponent() {
  const { user, loading, error } = useSession();

  return (
    <div>
      <div data-testid="loading">{String(loading)}</div>
      <div data-testid="user">{user ? JSON.stringify(user) : 'null'}</div>
      <div data-testid="error">{error ?? 'null'}</div>
    </div>
  );
}

describe('useSession hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should set user and loading false when getClientSession resolves', async () => {
    const fakeUser = { id: '1', name: 'Tester' };
    mockGetClientSession.mockResolvedValueOnce(fakeUser);

    render(<TestComponent />);

    // initially loading true
    expect(screen.getByTestId('loading').textContent).toBe('true');

    await waitFor(() =>
      expect(screen.getByTestId('loading').textContent).toBe('false')
    );

    expect(screen.getByTestId('user').textContent).toBe(
      JSON.stringify(fakeUser)
    );
    expect(screen.getByTestId('error').textContent).toBe('null');
  });

  it('should set error and loading false when getClientSession throws', async () => {
    mockGetClientSession.mockRejectedValueOnce(new Error('fail'));

    render(<TestComponent />);

    await waitFor(() =>
      expect(screen.getByTestId('loading').textContent).toBe('false')
    );

    expect(screen.getByTestId('user').textContent).toBe('null');
    expect(screen.getByTestId('error').textContent).toBe(
      'Não foi possível carregar a sessão'
    );
  });
});
