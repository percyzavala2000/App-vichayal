import {axiosClient} from '@core/api/axiosClient';

import {Turno} from '../types/turno.types';

export const turnosApi = {
  async getMisTurnos(): Promise<Turno[]> {
    const {data} = await axiosClient.get<Turno[]>(
      '/api/v1/agricultor/me/turnos',
    );

    return data;
  },
};