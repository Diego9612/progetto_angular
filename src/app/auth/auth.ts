import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http: HttpClient = inject(HttpClient);
  readonly AUTH_URL: string = 'http://localhost:8000/api/v1/dj-rest-auth';

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.AUTH_URL}/login/`, {
      username: username,
      password: password,
    });
  }

  logout(): Observable<object> {
    return this.http.post(`${this.AUTH_URL}/logout/`, {});
  }

  isUserLogged(): boolean {
    return !!localStorage.getItem('token');
  }
}
