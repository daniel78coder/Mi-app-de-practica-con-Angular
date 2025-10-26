import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home.component').then(c => c.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then(c => c.AboutComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(c => c.DashboardComponent)
  },
  {
    path: 'users',  // ← RUTA CORREGIDA
    loadComponent: () =>
      import('./components/feature/user-list/user-list.component').then(c => c.UserListComponent)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
