import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AuthUser {
  username: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  login(username: string, password: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>('/api/auth/login', { username, password });
  }

  logout(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>('/api/auth/logout', {});
  }

  getUser(): Observable<AuthUser> {
    return this.http.get<AuthUser>('/api/auth/me');
  }
}
