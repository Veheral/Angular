import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-acerca',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1 class="titulo">Acerca del proyecto</h1>

    <p class="entrada">
      Una aplicación mínima para aprender Angular moderno: componentes standalone, signals,
      el nuevo control de flujo en plantillas y rutas con carga diferida.
    </p>

    <ul class="puntos">
      <li><strong>Estado</strong> — un servicio con signals y datos calculados.</li>
      <li><strong>Persistencia</strong> — localStorage sincronizado con un effect.</li>
      <li><strong>Comunicación</strong> — input.required() y output() entre componentes.</li>
      <li><strong>Pruebas</strong> — specs de Jasmine sobre el servicio y el componente raíz.</li>
    </ul>
  `,
  styles: `
    :host {
      display: block;
      max-inline-size: 46rem;
    }
    .titulo {
      font-size: clamp(1.8rem, 5vw, 2.4rem);
    }
    .entrada {
      font-size: 1.05rem;
      color: var(--tinta-suave);
    }
    .puntos {
      margin: 1.5rem 0 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 0.75rem;
    }
    .puntos li {
      border-block-start: 1px solid var(--linea);
      padding-block-start: 0.75rem;
    }
  `,
})
export class AcercaComponent {}
