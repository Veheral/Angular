export type EstadoLectura = 'pendiente' | 'leyendo' | 'terminado';

export interface Libro {
  id: string;
  titulo: string;
  autor: string;
  estado: EstadoLectura;
  paginas: number;
  paginasLeidas: number;
  creadoEn: string;
}

export type NuevoLibro = Pick<Libro, 'titulo' | 'autor' | 'paginas'>;

export const ETIQUETAS_ESTADO: Record<EstadoLectura, string> = {
  pendiente: 'Pendiente',
  leyendo: 'Leyendo',
  terminado: 'Terminado',
};
