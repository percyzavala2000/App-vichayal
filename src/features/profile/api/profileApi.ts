import {axiosClient} from '@core/api/axiosClient';

import {ProfileResponse} from '../types/profile.types';

export const profileApi = {
  async me(): Promise<ProfileResponse> {
    const response =
      await axiosClient.get<
        ProfileResponse
      >('/api/v1/auth/me');

    return response.data;
  },
};