import type { AuthStoreState } from '@/store/authStore';
import { useAuthStore } from '@/store/authStore';

export type RootState = {
  auth: AuthStoreState;
};

export function getRootState(): RootState {
  return {
    auth: useAuthStore.getState(),
  };
}

export type AppDispatch = (action?: unknown) => void;
export type AppThunk<ReturnType = void> = (dispatch: AppDispatch, getState: () => RootState) => ReturnType;

function internalDispatch(action?: unknown): void {
  if (typeof action !== 'function') return;

  if (action.length > 0) {
    (action as AppThunk)(internalDispatch, getRootState);
    return;
  }

  (action as () => unknown)();
}

export const store = {
  dispatch: internalDispatch,
  getState: getRootState
};

export type AppStore = typeof store;
