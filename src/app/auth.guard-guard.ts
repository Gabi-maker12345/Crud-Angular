import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from './services/auth';

export const authGuard = () => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  if (!token) return router.parseUrl('/login');
  return true;
};

export const marioguard = () => {
  const router = inject(Router);
  const authService = inject(Auth);
  const token = localStorage.getItem('token');

  if (!token) return true;

  const user = authService.getCurrentUser();
  if (user?.is_admin) return router.parseUrl('/admin/usuarios');
  return router.parseUrl('/profile');
};