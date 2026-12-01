export interface Parcela {
  id: number;
  codigo: string;
  nombre: string;
  hectareas: number;
  cultivo: string | null;
  estado: string;
  agricultorId: number;
  agricultor: string;
}