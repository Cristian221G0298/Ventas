import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent),
  },
  {
    path: 'pagos',
    canActivate: [authGuard],
    loadComponent: () => import('./pagos/pagos.component').then(m => m.PagosComponent),
  },
  {
    path: 'clientes',
    canActivate: [authGuard],
    loadComponent: () => import('./clientes/cliente-list/cliente-list.component').then(m => m.ClienteListComponent),
  },
  {
    path: 'clientes/nuevo',
    canActivate: [authGuard],
    loadComponent: () => import('./clientes/cliente-form/cliente-form.component').then(m => m.ClienteFormComponent),
  },
  {
    path: 'clientes/editar/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./clientes/cliente-form/cliente-form.component').then(m => m.ClienteFormComponent),
  },
  {
    path: 'ventas',
    canActivate: [authGuard],
    loadComponent: () => import('./ventas/venta-list/venta-list.component').then(m => m.VentaListComponent),
  },
  {
    path: 'ventas/nueva',
    canActivate: [authGuard],
    loadComponent: () => import('./ventas/venta-form/venta-form.component').then(m => m.VentaFormComponent),
  },
  {
    path: 'ventas/editar/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./ventas/venta-form/venta-form.component').then(m => m.VentaFormComponent),
  },
  { path: '**', redirectTo: 'dashboard' },
];
