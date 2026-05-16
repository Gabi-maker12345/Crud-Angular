import { Routes } from '@angular/router';
import { authGuard, marioguard } from './auth.guard-guard';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { UserList } from './components/user-list/user-list';
import { Profile } from './components/profile/profile';
import { Disciplines } from './components/disciplines/disciplines';
import { adminGuard } from './admin.guard-guard';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  },

  { path: 'login',    
    component: Login,    
    title: 'Acessar Sistema', 
  },

  { path: 
    'register', 
    component: Register, 
    title: 'Criar Conta',
  },

  { 
    path: 'profile', 
    component: Profile,
    title: 'Meu Perfil',
  },
  { 
    path: 'admin/usuarios', 
    component: UserList,
    title: 'Painel Administrativo',
        canActivate: [authGuard, adminGuard]
      },
  { 
    path: 'admin/disciplines', 
    component: Disciplines,
    title: 'Disciplinas',
    canActivate: [authGuard, adminGuard]
  },

  { path: '**', redirectTo: 'login' }
];