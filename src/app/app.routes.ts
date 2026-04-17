import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'resena',
    loadComponent: () => import('./resena/resena.page').then( m => m.ResenaPage)
  },

  {
    path: 'c-resena',
    loadComponent: () => import('./modulo-reseña/c-resena/c-resena.component').then( m => m.CResenaComponent) 
  },
 {
    path: 'c-vista-comentario',
    loadComponent: () => import('./modulo-reseña/c-vista-comentario/c-vista-comentario.component').then( m => m.CVistaComentarioComponent) 
  },
];
