import {axiosClient} from './axiosClient';

export function setupInterceptors() {
  axiosClient.interceptors.response.use(
    response => response,

    async error => {
      return Promise.reject(error);
    },
  );
}