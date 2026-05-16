import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { ToastService } from '../../services/toast';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
})
export class Login {
  creds = { email: '', password: '' };

  constructor(
    private authService: Auth,
    private toast: ToastService,
    private router: Router
  ) {}

  onLogin() {
    this.authService.login(this.creds).subscribe({
      next: (res: any) => {
        this.toast.success('Login realizado com sucesso!');
        if (res.user.is_admin) {
          this.router.navigate(['/admin/usuarios']);
        } else {
          this.router.navigate(['/profile']);
        }
      },
      error: (err: any) => {
        this.toast.error(err.error?.error || 'E-mail ou senha inválidos.');
      }
    });
  }
}