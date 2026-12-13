import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { authGuard } from './auth/auth-guard';
import { MovieList } from './movies/movie-list/movie-list';

export const routes: Routes = [
  { path: '', component: MovieList, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
