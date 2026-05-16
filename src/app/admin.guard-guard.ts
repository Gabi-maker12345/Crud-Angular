import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from './services/auth';
import { ToastService } from './services/toast';

export const adminGuard = () => {
  const router = inject(Router);
  const authService = inject(Auth);
  const toast = inject(ToastService);

  const token = localStorage.getItem('token');
  if (!token) return router.parseUrl('/login');

  const user = authService.getCurrentUser();

  if (!user) {
    return router.parseUrl('/login');
  }

  if (!user.is_admin) {
    toast.error('Acesso negado. Área exclusiva para administradores.');
    return router.parseUrl('/profile');
  }

  return true;
};