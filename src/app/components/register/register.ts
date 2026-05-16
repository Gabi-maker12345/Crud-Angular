import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
})
export class Register {
  userData = { name: '', email: '', password: '', location: '', number: '' };

  constructor(
    private http: HttpClient,
    private authService: Auth,
    private toast: ToastService,
    private router: Router
  ) {}

  onSubmit() {
    const url = 'http://127.0.0.1:8000/api/auth/register';
    const payload = { ...this.userData, is_admin: false };

    this.http.post(url, payload).subscribe({
      next: () => {
        this.authService.login({
          email: this.userData.email,
          password: this.userData.password
        }).subscribe({
          next: (res: any) => {
            this.toast.success('Conta criada! Bem-vindo(a).');
            if (res.user?.is_admin) {
              this.router.navigate(['/admin/usuarios']);
            } else {
              this.router.navigate(['/profile']);
            }
          },
          error: () => {
            this.toast.info('Conta criada! Faça login para continuar.');
            this.router.navigate(['/login']);
          }
        });
      },
      error: () => {
        this.toast.error('Erro ao criar conta. Verifique os dados ou se o e-mail já existe.');
      }
    });
  }
}