import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { TarjetaLibroComponent } from '../../components/tarjeta-libro/tarjeta-libro.component';
import { EstadoLectura } from '../../models/libro';
import { BibliotecaService } from '../../services/biblioteca.service';

type Filtro = 'todos' | EstadoLectura;

@Component({
  selector: 'app-lecturas',
  standalone: true,
  imports: [FormsModule, TarjetaLibroComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lecturas.component.html',
  styleUrl: './lecturas.component.css',
})
export class LecturasComponent {
  private readonly biblioteca = inject(BibliotecaService);

  readonly total = this.biblioteca.total;
  readonly terminados = this.biblioteca.terminados;
  readonly paginasLeidas = this.biblioteca.paginasLeidas;

  readonly filtro = signal<Filtro>('todos');
  readonly filtros: Filtro[] = ['todos', 'pendiente', 'leyendo', 'terminado'];
  readonly etiquetasFiltro: Record<Filtro, string> = {
    todos: 'Todos',
    pendiente: 'Pendientes',
    leyendo: 'Leyendo',
    terminado: 'Terminados',
  };

  readonly libros = computed(() => {
    const filtro = this.filtro();
    const libros = this.biblioteca.libros();
    return filtro === 'todos' ? libros : libros.filter((libro) => libro.estado === filtro);
  });

  titulo = '';
  autor = '';
  paginas: number | null = null;

  guardar(): void {
    const titulo = this.titulo.trim();
    const autor = this.autor.trim();
    const paginas = Number(this.paginas);

    if (!titulo || !autor || !paginas || paginas <= 0) return;

    this.biblioteca.agregar({ titulo, autor, paginas });
    this.titulo = '';
    this.autor = '';
    this.paginas = null;
  }

  cambiarEstado(id: string, estado: EstadoLectura): void {
    this.biblioteca.cambiarEstado(id, estado);
  }

  registrarProgreso(id: string, paginas: number): void {
    this.biblioteca.registrarProgreso(id, paginas);
  }

  eliminar(id: string): void {
    this.biblioteca.eliminar(id);
  }
}
