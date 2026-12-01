export interface Turno {
  id: number;
  codigo: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  estado: string;
  observaciones: string | null;
  motivoCancelacion: string | null;
}