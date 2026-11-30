import axios from 'axios';

import {ENV} from '@core/config/env';

export const axiosClient =
  axios.create({
    baseURL: ENV.API_URL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 15000,
  });