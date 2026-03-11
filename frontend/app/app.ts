import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterModule } from '@angular/router';
import { AuthService } from './application/services/auth.service';
import { ToastService } from './core/services/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  currentUser$ = this.authService.currentUser$;
  isAuthenticated$ = this.authService.isAuthenticated$;
  toast$ = this.toastService.toast$;

  logout(): void {
    this.authService.logout().subscribe(() => {
      this.toastService.success('Sesion cerrada correctamente');
      this.router.navigate(['/home']);
    });
  }

  clearToast(): void {
    this.toastService.clear();
  }
}
