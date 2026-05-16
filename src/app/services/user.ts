import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly API_ADMIN = 'http://127.0.0.1:8000/api/admin';

  constructor(private http: HttpClient) {}

  list() {
    return this.http.get<any[]>(`${this.API_ADMIN}/all-users`);
  }

  create(user: any) {
    if (user.id) {
      return this.http.put(`${this.API_ADMIN}/users/${user.id}`, user);
    }
    return this.http.post(`${this.API_ADMIN}/users`, user);
  }

  delete(id: number) {
    return this.http.delete(`${this.API_ADMIN}/users/${id}`);
  }
}