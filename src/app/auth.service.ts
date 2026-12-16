import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';

export interface RegisterData {
  nom: string;
  prenom: string;
  email: string;
  username: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private readonly API = 'https://backend-bbu2.onrender.com/api/auth';

  register(data: RegisterData) {
    return this.http.post(`${this.API}/register`, data);
  }

  login(username: string, password: string) {
    return this.http
      .post<{ token: string }>(`${this.API}/login`, { username, password })
      .pipe(tap(res => localStorage.setItem('token', res.token)));
  }

  logout() {
    localStorage.removeItem('token');
  }

  get token() {
    return localStorage.getItem('token');
  }

  isLoggedIn() {
    return !!this.token;
  }
}