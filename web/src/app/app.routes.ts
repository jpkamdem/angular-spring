import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Accueil',
    loadComponent: () => import('./protected/home/home/home').then((module) => module.Home),
  },
  {
    path: 'login',
    title: 'Se connecter',
    loadComponent: () => import('./public/login/login/login').then((module) => module.Login),
  },
  {
    path: 'signup',
    title: 'Créer un compte',
    loadComponent: () => import('./public/signup/signup/signup').then((module) => module.Signup),
  },
  {
    path: 'home',
    title: 'Accueil',
    loadComponent: () => import('./protected/home/home/home').then((module) => module.Home),
  },
];
