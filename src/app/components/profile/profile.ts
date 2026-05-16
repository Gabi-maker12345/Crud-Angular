import { Component, OnInit } from '@angular/core';
import { Auth } from '../../services/auth';
import { UserService } from '../../services/user';
import { DisciplinaService } from '../../services/disciplina';
import { ToastService } from '../../services/toast';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
})
export class Profile implements OnInit {
  user: any = null;
  showEdit = false;
  editForm: any = { name: '', location: '', number: '', password: '' };

  // Disciplinas
  myDisciplinas: any[] = [];
  allDisciplinas: any[] = [];
  showDiscModal = false;
  myDiscIds: Set<number> = new Set();
  toggling: Set<number> = new Set();

  constructor(
    private authService: Auth,
    private userService: UserService,
    private disciplinaService: DisciplinaService,
    private toast: ToastService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    const cached = this.authService.currentUser;
    if (cached) {
      this.user = cached;
      this.loadMyDisciplinas();
    } else {
      this.authService.getProfile().subscribe({
        next: (data: any) => {
          this.user = data;
          this.loadMyDisciplinas();
        },
        error: () => this.router.navigate(['/login'])
      });
    }
  }

  loadMyDisciplinas() {
    this.disciplinaService.getMyDisciplinas(this.user.id).subscribe({
      next: (data) => {
        this.myDisciplinas = data;
        this.myDiscIds = new Set(data.map((d: any) => d.id));
        this.cdr.detectChanges();
      },
      error: () => this.toast.error('Erro ao carregar disciplinas.')
    });
  }

  openDiscModal() {
    this.disciplinaService.listAllPublic().subscribe({
      next: (data) => {
        this.allDisciplinas = data;
        this.showDiscModal = true;
      },
      error: () => this.toast.error('Erro ao carregar disciplinas disponíveis.')
    });
  }

  toggleDisc(disciplinaId: number) {
    if (this.isToggling(disciplinaId)) return;

    const wasAssociated = this.isMyDisc(disciplinaId);
    if (wasAssociated) {
      this.myDiscIds.delete(disciplinaId);
    } else {
      this.myDiscIds.add(disciplinaId);
    }
    this.toggling.add(disciplinaId);
    this.cdr.detectChanges();

    this.disciplinaService.toggleMy(this.user.id, disciplinaId).subscribe({
      next: () => {
        this.toggling.delete(disciplinaId);
        this.cdr.detectChanges();
      },
      error: () => {
        if (wasAssociated) {
          this.myDiscIds.add(disciplinaId);
        } else {
          this.myDiscIds.delete(disciplinaId);
        }
        this.toggling.delete(disciplinaId);
        this.toast.error('Erro ao atualizar inscrição.');
        this.cdr.detectChanges();
      }
    });
  }

  closeDiscModal() {
    this.showDiscModal = false;
    this.loadMyDisciplinas(); 
  }

  isMyDisc(id: number): boolean {
    return this.myDiscIds.has(id);
  }

  isToggling(id: number): boolean {
    return this.toggling.has(id);
  }

  openEdit() {
    this.editForm = {
      name: this.user.name,
      location: this.user.location || '',
      number: this.user.number || '',
      password: ''
    };
    this.showEdit = true;
  }

  closeEdit() { this.showEdit = false; }

  saveEdit() {
    const payload: any = {
      id: this.user.id,
      name: this.editForm.name,
      location: this.editForm.location,
      number: this.editForm.number,
    };
    if (this.editForm.password) payload.password = this.editForm.password;

    this.userService.create(payload).subscribe({
      next: (updated: any) => {
        this.user = { ...this.user, ...updated.user ?? updated };
        this.toast.success('Perfil atualizado com sucesso!');
        this.closeEdit();
      },
      error: () => this.toast.error('Erro ao salvar perfil. Tente novamente.')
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