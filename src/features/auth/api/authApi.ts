import {axiosClient} from '@core/api/axiosClient';

interface LoginRequest {
  usuario: string;
  password: string;
}

export const authApi = {
  async login(
    request: LoginRequest,
  ) {
    const {data} =
      await axiosClient.post(
        '/api/v1/auth/login',
        request,
      );

    return data;
  },

  async refresh(
    refreshToken: string,
  ) {
    const {data} =
      await axiosClient.post(
        '/api/v1/auth/refresh',
        {
          refreshToken,
        },
      );

    return data;
  },
};