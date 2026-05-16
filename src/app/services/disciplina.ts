import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DisciplinaService {
  private readonly API_ADMIN = 'http://127.0.0.1:8000/api/admin';
  private readonly API = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  listAll() {
    return this.http.get<any[]>(`${this.API_ADMIN}/disciplines`);
  }

  create(nome: string) {
    return this.http.post(`${this.API_ADMIN}/disciplines`, { nome });
  }

  delete(id: number) {
    return this.http.delete(`${this.API_ADMIN}/disciplines/${id}`);
  }

  getUserDisciplinas(userId: number) {
    return this.http.get<any[]>(`${this.API_ADMIN}/users/${userId}/disciplines`);
  }

  toggle(userId: number, disciplinaId: number) {
    return this.http.post(`${this.API_ADMIN}/users/${userId}/disciplines/toggle`, {
      disciplina_id: disciplinaId
    });
  }

  getMyDisciplinas(userId: number) {
    return this.http.get<any[]>(`${this.API}/users/${userId}/disciplines`);
  }

  toggleMy(userId: number, disciplinaId: number) {
    return this.http.post(`${this.API}/users/${userId}/disciplines/toggle`, {
      disciplina_id: disciplinaId
    });
  }

  listAllPublic() {
    return this.http.get<any[]>(`${this.API}/disciplines`);
  }
}