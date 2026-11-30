import {axiosClient} from '@core/api/axiosClient';

import {
  LoginRequest,
  LoginResponse,
} from '../types/auth.types';

export const authApi = {
  async login(
    data: LoginRequest,
  ): Promise<LoginResponse> {
    const response =
      await axiosClient.post(
        '/api/v1/auth/login',
        data,
      );

    return response.data;
  },
};