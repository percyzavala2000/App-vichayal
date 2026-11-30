import {create} from 'zustand';
import {storage} from '@core/storage/mmkv';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  agricultorId: number | null;
  usuario: string | null;

  isAuthenticated: boolean;
  isLoading: boolean;

  setSession: (
    accessToken: string,
    refreshToken: string,
    agricultorId: number,
    usuario: string,
  ) => void;

  restoreSession: () => void;

  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  agricultorId: null,
  usuario: null,

  isAuthenticated: false,
  isLoading: true,

  setSession: (
    accessToken,
    refreshToken,
    agricultorId,
    usuario,
  ) => {
    storage.set('accessToken', accessToken);
    storage.set('refreshToken', refreshToken);
    storage.set('agricultorId', agricultorId);
    storage.set('usuario', usuario);

    set({
      accessToken,
      refreshToken,
      agricultorId,
      usuario,
      isAuthenticated: true,
      isLoading: false,
    });
  },

  restoreSession: () => {
    const accessToken =
      storage.getString('accessToken');

    const refreshToken =
      storage.getString('refreshToken');

    const usuario =
      storage.getString('usuario');

    const agricultorId =
      storage.getNumber('agricultorId');

    if (
      accessToken &&
      refreshToken &&
      usuario &&
      agricultorId
    ) {
      set({
        accessToken,
        refreshToken,
        agricultorId,
        usuario,
        isAuthenticated: true,
        isLoading: false,
      });
    } else {
      set({
        accessToken: null,
        refreshToken: null,
        agricultorId: null,
        usuario: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  },

  logout: () => {
    storage.clearAll();

    set({
      accessToken: null,
      refreshToken: null,
      agricultorId: null,
      usuario: null,
      isAuthenticated: false,
      isLoading: false,
    });
  },
}));