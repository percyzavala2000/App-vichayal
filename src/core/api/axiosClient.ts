import axios from 'axios';

import {ENV} from '@core/config/env';
import {storage} from '@core/storage/mmkv';

import {setupInterceptors}
  from './interceptors';

export const axiosClient = axios.create({
  baseURL: ENV.API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

axiosClient.interceptors.request.use(
  config => {
    const token =
      storage.getString('accessToken');

    console.log(
      'TOKEN MMKV:',
      token,
    );

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;

      console.log(
        'AUTH HEADER:',
        config.headers.Authorization,
      );
    }

    return config;
  },
  error => Promise.reject(error),
);

setupInterceptors(
  axiosClient,
);