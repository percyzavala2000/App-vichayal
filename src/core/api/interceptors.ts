import axios, {AxiosResponse,AxiosError} from 'axios';

import {storage}
  from '@core/storage/mmkv';

import {authApi}
  from '@features/auth/api/authApi';

export async function setupInterceptors(
  axiosClient: any,
) {
  axiosClient.interceptors.response.use(
(response: AxiosResponse) => response,

    async (error: any)=> {
      const originalRequest =
        error.config;

      if (
        error.response?.status === 401 &&
        !originalRequest._retry
      ) {
        originalRequest._retry = true;

        try {
          const refreshToken =
            storage.getString(
              'refreshToken',
            );

          if (!refreshToken) {
            throw new Error(
              'Refresh token inexistente',
            );
          }

          const tokens =
            await authApi.refresh(
              refreshToken,
            );

          storage.set(
            'accessToken',
            tokens.accessToken,
          );

          storage.set(
            'refreshToken',
            tokens.refreshToken,
          );

          originalRequest.headers.Authorization =
            `Bearer ${tokens.accessToken}`;

          return axios(
            originalRequest,
          );
        } catch (refreshError) {
          storage.clearAll();

          return Promise.reject(
            refreshError,
          );
        }
      }

      return Promise.reject(error);
    },
  );
}