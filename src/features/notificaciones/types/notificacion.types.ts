export interface Notificacion {
  id: number;
  titulo: string;
  mensaje: string;
  fecha?: string;
  estado?: string;
  leida?: boolean;
}

export interface NotificacionPage {
  contenido: Notificacion[];

  pagina: number;
  tamanio: number;

  totalElementos: number;
  totalPaginas: number;

  primera: boolean;
  ultima: boolean;
}