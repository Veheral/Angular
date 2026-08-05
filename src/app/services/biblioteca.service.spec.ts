import { TestBed } from '@angular/core/testing';

import { BibliotecaService } from './biblioteca.service';

describe('BibliotecaService', () => {
  let servicio: BibliotecaService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    servicio = TestBed.inject(BibliotecaService);
  });

  it('agrega un libro nuevo como pendiente', () => {
    const totalPrevio = servicio.total();

    servicio.agregar({ titulo: 'Rayuela', autor: 'Julio Cortázar', paginas: 600 });

    expect(servicio.total()).toBe(totalPrevio + 1);
    expect(servicio.libros()[0].titulo).toBe('Rayuela');
    expect(servicio.libros()[0].estado).toBe('pendiente');
  });

  it('marca como terminado al alcanzar la última página', () => {
    servicio.agregar({ titulo: 'Nada', autor: 'Carmen Laforet', paginas: 300 });
    const id = servicio.libros()[0].id;

    servicio.registrarProgreso(id, 300);

    expect(servicio.libros()[0].estado).toBe('terminado');
    expect(servicio.terminados()).toBeGreaterThan(0);
  });

  it('no permite un progreso mayor que el total de páginas', () => {
    servicio.agregar({ titulo: 'Beltenebros', autor: 'Antonio Muñoz Molina', paginas: 250 });
    const id = servicio.libros()[0].id;

    servicio.registrarProgreso(id, 999);

    expect(servicio.libros()[0].paginasLeidas).toBe(250);
  });

  it('elimina un libro por id', () => {
    servicio.agregar({ titulo: 'Los detectives salvajes', autor: 'Roberto Bolaño', paginas: 609 });
    const id = servicio.libros()[0].id;

    servicio.eliminar(id);

    expect(servicio.libros().some((libro) => libro.id === id)).toBeFalse();
  });
});
