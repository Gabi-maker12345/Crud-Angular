import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly API = 'http://127.0.0.1:8000/api/auth';
  currentUser: any = null;

  constructor(private http: HttpClient) {}

  login(creds: any) {
    return this.http.post(`${this.API}/login`, creds).pipe(
      tap((res: any) => {
        if (res.token) localStorage.setItem('token', res.token);
        if (res.user) localStorage.setItem('user', JSON.stringify(res.user));
        this.currentUser = res.user;
      })
    );
  }

  getProfile() {
    return this.http.get(`${this.API}/me`).pipe(
      tap((data: any) => {
        this.currentUser = data;
        localStorage.setItem('user', JSON.stringify(data));
      })
    );
  }

  logout() {
    return this.http.post(`${this.API}/logout`, {}).pipe(
      tap(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.currentUser = null;
      })
    );
  }

  getCurrentUser() {
    if (this.currentUser) return this.currentUser;
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  }
}