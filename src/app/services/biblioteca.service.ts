import { Injectable, computed, effect, signal } from '@angular/core';

import { EstadoLectura, Libro, NuevoLibro } from '../models/libro';

const CLAVE_ALMACEN = 'lecturas-app:libros';

const SEMILLA: Libro[] = [
  {
    id: 'seed-1',
    titulo: 'El infinito en un junco',
    autor: 'Irene Vallejo',
    estado: 'leyendo',
    paginas: 452,
    paginasLeidas: 180,
    creadoEn: '2024-01-12T10:00:00.000Z',
  },
  {
    id: 'seed-2',
    titulo: 'La ciudad y los perros',
    autor: 'Mario Vargas Llosa',
    estado: 'terminado',
    paginas: 419,
    paginasLeidas: 419,
    creadoEn: '2024-02-03T10:00:00.000Z',
  },
];

@Injectable({ providedIn: 'root' })
export class BibliotecaService {
  private readonly _libros = signal<Libro[]>(this.leerAlmacen());

  /** Lista completa, en solo lectura. */
  readonly libros = this._libros.asReadonly();

  readonly total = computed(() => this._libros().length);

  readonly terminados = computed(
    () => this._libros().filter((libro) => libro.estado === 'terminado').length,
  );

  readonly paginasLeidas = computed(() =>
    this._libros().reduce((suma, libro) => suma + libro.paginasLeidas, 0),
  );

  constructor() {
    effect(() => this.guardarAlmacen(this._libros()));
  }

  agregar(datos: NuevoLibro): void {
    const libro: Libro = {
      ...datos,
      id: crypto.randomUUID(),
      estado: 'pendiente',
      paginasLeidas: 0,
      creadoEn: new Date().toISOString(),
    };
    this._libros.update((libros) => [libro, ...libros]);
  }

  cambiarEstado(id: string, estado: EstadoLectura): void {
    this._libros.update((libros) =>
      libros.map((libro) =>
        libro.id === id
          ? {
              ...libro,
              estado,
              paginasLeidas: estado === 'terminado' ? libro.paginas : libro.paginasLeidas,
            }
          : libro,
      ),
    );
  }

  registrarProgreso(id: string, paginasLeidas: number): void {
    this._libros.update((libros) =>
      libros.map((libro) => {
        if (libro.id !== id) return libro;
        const leidas = Math.max(0, Math.min(paginasLeidas, libro.paginas));
        return {
          ...libro,
          paginasLeidas: leidas,
          estado: leidas >= libro.paginas ? 'terminado' : leidas > 0 ? 'leyendo' : libro.estado,
        };
      }),
    );
  }

  eliminar(id: string): void {
    this._libros.update((libros) => libros.filter((libro) => libro.id !== id));
  }

  private leerAlmacen(): Libro[] {
    try {
      const guardado = localStorage.getItem(CLAVE_ALMACEN);
      return guardado ? (JSON.parse(guardado) as Libro[]) : SEMILLA;
    } catch {
      return SEMILLA;
    }
  }

  private guardarAlmacen(libros: Libro[]): void {
    try {
      localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(libros));
    } catch {
      // Almacenamiento no disponible: la sesión sigue funcionando en memoria.
    }
  }
}
