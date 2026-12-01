import {axiosClient} from '@core/api/axiosClient';

import {
  NotificacionPage,
} from '../types/notificacion.types';

export const notificacionesApi = {
  async getMisNotificaciones():
    Promise<NotificacionPage> {

    const {data} =
      await axiosClient.get<NotificacionPage>(
        '/api/v1/agricultor/me/notificaciones',
      );

    return data;
  },
};