import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../application/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>Iniciar Sesión</h1>
        <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              placeholder="tu@email.com"
              class="form-control"
            />
          </div>

          <div class="form-group">
            <label for="password">Contraseña</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              placeholder="Contraseña"
              class="form-control"
            />
          </div>

          <button type="submit" class="btn-primary" [disabled]="!loginForm.valid || isLoading">
            {{ isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
          </button>

          <p *ngIf="errorMessage" class="error-message">{{ errorMessage }}</p>
        </form>

        <p class="signup-link">
          ¿No tienes cuenta?
          <a href="/auth/register">Regístrate aquí</a>
        </p>
      </div>
    </div>
  `,
  styles: [
    `
      .login-container {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background: linear-gradient(135deg, #A8D8BA 0%, #7ECB8F 100%);
      }

      .login-card {
        background: #ffffff;
        padding: 40px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(45, 106, 79, 0.2);
        width: 100%;
        max-width: 400px;
        border: 1px solid rgba(45, 106, 79, 0.15);
      }

      h1 {
        text-align: center;
        color: #2D6A4F;
        margin-bottom: 30px;
      }

      .form-group {
        margin-bottom: 20px;
      }

      label {
        display: block;
        margin-bottom: 8px;
        color: #2D6A4F;
        font-weight: 600;
      }

      .form-control {
        width: 100%;
        padding: 12px;
        border: 1px solid #d9e8db;
        border-radius: 6px;
        font-size: 14px;
        transition: border-color 0.3s, box-shadow 0.3s;
      }

      .form-control:focus {
        outline: none;
        border-color: #7ECB8F;
        box-shadow: 0 0 0 3px rgba(126, 203, 143, 0.2);
      }

      .btn-primary {
        width: 100%;
        padding: 12px;
        background: linear-gradient(135deg, #A8D8BA 0%, #7ECB8F 100%);
        color: #1f4d39;
        border: none;
        border-radius: 6px;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 0.2s, box-shadow 0.2s;
      }

      .btn-primary:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 6px 14px rgba(45, 106, 79, 0.25);
      }

      .btn-primary:disabled {
        opacity: 0.7;
        cursor: not-allowed;
      }

      .error-message {
        color: #c0392b;
        font-size: 14px;
        margin-top: 15px;
        text-align: center;
      }

      .signup-link {
        text-align: center;
        margin-top: 20px;
        color: #2D6A4F;
      }

      .signup-link a {
        color: #2D6A4F;
        text-decoration: none;
        font-weight: 700;
      }

      .signup-link a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onLogin(): void {
    if (!this.loginForm.valid) return;

    this.isLoading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.value;
    this.authService.login(email, password).subscribe({
      next: (result) => {
  const user = result.user;

  if (user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') {
    this.router.navigate(['/admin']);
  } else {
    this.router.navigate(['/home']);
  }
}
      ,
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = 'Error al iniciar sesión. Verifica tus credenciales.';
        console.error('Login error:', error);
      },
    });
  }
}

