import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DisciplinaService } from '../../services/disciplina';
import { UserService } from '../../services/user';
import { ToastService } from '../../services/toast';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-disciplines',
  templateUrl: './disciplines.html',
  styleUrls: ['./disciplines.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
})
export class Disciplines implements OnInit {
  disciplinas: any[] = [];
  users: any[] = [];
  loading = true;
  novaDisciplina = '';

  showAssocModal = false;
  selectedUser: any = null;
  userDisciplinas: Set<number> = new Set();
  toggling: Set<number> = new Set();

  constructor(
    private disciplinaService: DisciplinaService,
    private userService: UserService,
    private authService: Auth,
    private toast: ToastService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const token = localStorage.getItem('token');
    if (!token) { this.router.navigate(['/login']); return; }
    this.carregar();
  }

  carregar() {
    this.loading = true;

    this.disciplinaService.listAll().subscribe({
      next: (data) => {
        this.disciplinas = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Erro ao carregar disciplinas.');
        this.loading = false;
      }
    });

    this.userService.list().subscribe({
      next: (data: any) => {
        this.users = Array.isArray(data) ? data : data.users ?? data.data ?? [];
        this.cdr.markForCheck();
      },
      error: () => this.toast.error('Erro ao carregar usuários.')
    });
  }

  criarDisciplina() {
    if (!this.novaDisciplina.trim()) {
      this.toast.warning('Digite o nome da disciplina.');
      return;
    }
    this.disciplinaService.create(this.novaDisciplina.trim()).subscribe({
      next: () => {
        this.toast.success('Disciplina criada!');
        this.novaDisciplina = '';
        this.carregar();
      },
      error: () => this.toast.error('Erro ao criar disciplina.')
    });
  }

  async excluirDisciplina(id: number) {
    const ok = await this.toast.confirm({
      title: 'Excluir disciplina',
      message: 'Esta ação removerá a disciplina de todos os usuários. Continuar?',
      confirmLabel: 'Excluir',
      danger: true
    });
    if (ok) {
      this.disciplinaService.delete(id).subscribe({
        next: () => {
          this.toast.success('Disciplina removida.');
          this.carregar();
        },
        error: () => this.toast.error('Erro ao remover disciplina.')
      });
    }
  }

  openAssoc(user: any) {
    this.selectedUser = user;
    this.userDisciplinas = new Set();
    this.showAssocModal = true;
    this.cdr.detectChanges();

    this.disciplinaService.getUserDisciplinas(user.id).subscribe({
      next: (data) => {
        this.userDisciplinas = new Set(data.map((d: any) => d.id));
        this.cdr.detectChanges();
      },
      error: () => this.toast.error('Erro ao carregar disciplinas do usuário.')
    });
  }

  closeAssoc() {
    this.showAssocModal = false;
    this.selectedUser = null;
    this.userDisciplinas = new Set();
    this.toggling = new Set();
  }

  isAssociated(disciplinaId: number): boolean {
    return this.userDisciplinas.has(disciplinaId);
  }

  isToggling(disciplinaId: number): boolean {
    return this.toggling.has(disciplinaId);
  }

  toggle(disciplinaId: number) {
    if (!this.selectedUser || this.isToggling(disciplinaId)) return;

    const wasAssociated = this.isAssociated(disciplinaId);
    if (wasAssociated) {
      this.userDisciplinas.delete(disciplinaId);
    } else {
      this.userDisciplinas.add(disciplinaId);
    }
    this.toggling.add(disciplinaId);
    this.cdr.detectChanges();

    this.disciplinaService.toggle(this.selectedUser.id, disciplinaId).subscribe({
      next: () => {
        this.toggling.delete(disciplinaId);
        this.cdr.detectChanges();
      },
      error: () => {
        if (wasAssociated) {
          this.userDisciplinas.add(disciplinaId);
        } else {
          this.userDisciplinas.delete(disciplinaId);
        }
        this.toggling.delete(disciplinaId);
        this.toast.error('Erro ao atualizar associação.');
        this.cdr.detectChanges();
      }
    });
  }

  async logout() {
    const ok = await this.toast.confirm({
      title: 'Sair da conta',
      message: 'Tem certeza que deseja encerrar sua sessão?',
      confirmLabel: 'Sair',
      danger: true
    });
    if (ok) {
      this.authService.logout().subscribe({
        next: () => this.router.navigate(['/login']),
        error: () => this.router.navigate(['/login'])
      });
    }
  }
}