import {axiosClient} from '@core/api/axiosClient';

import {Parcela} from '../types/parcela.types';

export const parcelasApi = {
  async getMisParcelas(): Promise<Parcela[]> {
    const {data} = await axiosClient.get<Parcela[]>(
      '/api/v1/agricultor/me/parcelas',
    );

    return data;
  },
};