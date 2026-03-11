import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../application/services/auth.service';

export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();

  if (user && (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN')) {
    return true;
  }

  router.navigate(['/home']);
  return false;
};

