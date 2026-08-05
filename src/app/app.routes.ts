import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Mis lecturas',
    loadComponent: () =>
      import('./pages/lecturas/lecturas.component').then((m) => m.LecturasComponent),
  },
  {
    path: 'acerca',
    title: 'Acerca del proyecto',
    loadComponent: () => import('./pages/acerca/acerca.component').then((m) => m.AcercaComponent),
  },
  { path: '**', redirectTo: '' },
];
