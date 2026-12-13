import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './auth/auth';
import { Logout } from './auth/logout/logout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Logout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Movies');
  private authService: AuthService = inject(AuthService);

  isUserLogged(): boolean {
    return this.authService.isUserLogged();
  }
}
