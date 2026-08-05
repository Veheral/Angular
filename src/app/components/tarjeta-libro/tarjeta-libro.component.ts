import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { ETIQUETAS_ESTADO, EstadoLectura, Libro } from '../../models/libro';

@Component({
  selector: 'app-tarjeta-libro',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tarjeta-libro.component.html',
  styleUrl: './tarjeta-libro.component.css',
})
export class TarjetaLibroComponent {
  readonly libro = input.required<Libro>();

  readonly estadoCambiado = output<EstadoLectura>();
  readonly progresoCambiado = output<number>();
  readonly eliminado = output<void>();

  readonly etiquetas = ETIQUETAS_ESTADO;
  readonly estados: EstadoLectura[] = ['pendiente', 'leyendo', 'terminado'];

  readonly porcentaje = computed(() => {
    const { paginas, paginasLeidas } = this.libro();
    return paginas > 0 ? Math.round((paginasLeidas / paginas) * 100) : 0;
  });

  alCambiarEstado(valor: string): void {
    this.estadoCambiado.emit(valor as EstadoLectura);
  }

  alCambiarProgreso(valor: string): void {
    this.progresoCambiado.emit(Number(valor));
  }
}
