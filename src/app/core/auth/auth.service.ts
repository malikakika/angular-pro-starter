import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AuthResponse, User } from './auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }): Observable<AuthResponse> {
    if (environment.mockAuth) {
      const mockResponse: AuthResponse = {
        accessToken: 'mock-token',
        user: {
          id: '1',
          email: data.email,
          role: 'ADMIN',
        },
      };

      return of(mockResponse);
    }

    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, data);
  }

  register(data: { email: string; password: string }): Observable<void> {
    if (environment.mockAuth) {
      return of(void 0);
    }

    return this.http.post<void>(`${this.apiUrl}/auth/register`, data);
  }

  storeSession(res: AuthResponse): void {
    localStorage.setItem('accessToken', res.accessToken);
    localStorage.setItem('user', JSON.stringify(res.user));
  }

  getUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? (JSON.parse(user) as User) : null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  logout(): void {
    localStorage.clear();
  }
}
