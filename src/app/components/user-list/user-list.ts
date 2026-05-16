import { Component, OnInit } from '@angular/core';
import { UserService } from '../../services/user';
import { Auth } from '../../services/auth';
import { ToastService } from '../../services/toast';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
})
export class UserList implements OnInit {
  users: any[] = [];
  showModal = false;
  loading = true;
  currentAdminId: number | null = null;
  userForm: any = { id: null, name: '', email: '', password: '', is_admin: false };

  constructor(
    private userService: UserService,
    private authService: Auth,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit() {
    const token = localStorage.getItem('token');
    if (!token) { this.router.navigate(['/login']); return; }
    const me = this.authService.getCurrentUser();
    this.currentAdminId = me?.id ?? null;
    this.listar();
  }

  listar() {
    this.loading = true;
    this.userService.list().subscribe({
      next: (data: any) => {
        this.users = Array.isArray(data) ? data : data.users ?? data.data ?? [];
        this.loading = false;
      },
      error: () => {
        this.toast.error('Erro ao carregar usuários.');
        this.loading = false;
      }
    });
  }

  isCurrentAdmin(userId: number): boolean {
    return this.currentAdminId === userId;
  }

  async logout() {
    const ok = await this.toast.confirm({
      title: 'Sair da conta',
      message: 'Tem certeza que deseja encerrar sua sessão?',
      confirmLabel: 'Sair',
      cancelLabel: 'Cancelar',
      danger: true
    });
    if (ok) {
      this.authService.logout().subscribe({
        next: () => this.router.navigate(['/login']),
        error: () => this.router.navigate(['/login'])
      });
    }
  }

  openModal(user: any = null) {
    if (user) {
      this.userForm = { ...user, password: '' };
    } else {
      this.resetForm();
    }
    this.showModal = true;
  }

  closeModal() { this.showModal = false; }

  salvar() {
    if (!this.userForm.name || !this.userForm.email) {
      this.toast.warning('Preencha os campos obrigatórios.');
      return;
    }
    this.userService.create(this.userForm).subscribe({
      next: () => {
        this.toast.success(this.userForm.id ? 'Usuário atualizado!' : 'Usuário criado!');
        this.listar();
        this.closeModal();
        this.resetForm();
      },
      error: () => {
        this.toast.error('Erro ao salvar. Tente novamente.');
      }
    });
  }

  async excluir(id: number) {
    if (this.isCurrentAdmin(id)) {
      this.toast.warning('Você não pode excluir sua própria conta.');
      return;
    }
    const ok = await this.toast.confirm({
      title: 'Excluir usuário',
      message: 'Esta ação é irreversível. Deseja continuar?',
      confirmLabel: 'Excluir',
      cancelLabel: 'Cancelar',
      danger: true
    });
    if (ok) {
      this.userService.delete(id).subscribe({
        next: () => {
          this.toast.success('Usuário excluído.');
          this.listar();
        },
        error: () => this.toast.error('Erro ao excluir usuário.')
      });
    }
  }

  resetForm() {
    this.userForm = { id: null, name: '', email: '', password: '', is_admin: false };
  }
}