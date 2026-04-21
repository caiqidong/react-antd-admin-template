import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

import { getToken } from '@/features/auth/shared';

const initialState = {
  token: getToken()
};

interface AuthActions {
  resetAuth: () => void;
  setToken: (token: string) => void;
}

export type AuthStoreState = typeof initialState & AuthActions;

type AuthSelectorState = AuthStoreState | { auth: AuthStoreState };

function getAuthState(state: AuthSelectorState): AuthStoreState {
  if ('auth' in state) {
    return state.auth;
  }

  return state;
}

export const useAuthStore = create<AuthStoreState, [['zustand/devtools', never]]>(
  devtools(
    set => ({
      ...initialState,
      resetAuth: () => {
        set({ token: '' });
      },
      setToken: token => {
        set({ token });
      }
    }),
    {
      enabled: import.meta.env.DEV,
      name: 'auth-store'
    }
  )
);

export const resetAuth = () => useAuthStore.getState().resetAuth();
export const setToken = (token: string) => useAuthStore.getState().setToken(token);

export const selectToken = (state: AuthSelectorState) => getAuthState(state).token;

/** Is login */
export const getIsLogin = (state: AuthSelectorState) => Boolean(selectToken(state));
