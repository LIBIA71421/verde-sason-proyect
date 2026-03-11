import { Observable, BehaviorSubject } from 'rxjs';
import { inject, Injectable } from '@angular/core';
import { LoginUseCase } from '../../domain/use-cases/auth/login.use-case';
import { RegisterUseCase } from '../../domain/use-cases/auth/register.use-case';
import { LogoutUseCase } from '../../domain/use-cases/auth/logout.use-case';
import { User } from '../../domain/entities/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loginUseCase = inject(LoginUseCase);
  private registerUseCase = inject(RegisterUseCase);
  private logoutUseCase = inject(LogoutUseCase);

  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(!!this.getUserFromStorage());
  private tokenSubject = new BehaviorSubject<string | null>(this.getTokenFromStorage());

  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  token$ = this.tokenSubject.asObservable();

  private getUserFromStorage(): User | null {
    try {
      const userStr = localStorage.getItem('currentUser');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }

  private getTokenFromStorage(): string | null {
    return localStorage.getItem('authToken');
  }

  private saveUserToStorage(user: User): void {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  private saveTokenToStorage(token: string): void {
    localStorage.setItem('authToken', token);
  }

  private clearStorage(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
  }

  login(email: string, password: string): Observable<{ user: User; token: string }> {
    return new Observable((observer) => {
      this.loginUseCase.execute(email, password).subscribe({
        next: (result) => {
          this.currentUserSubject.next(result.user);
          this.tokenSubject.next(result.token);
          this.isAuthenticatedSubject.next(true);
          this.saveUserToStorage(result.user);
          this.saveTokenToStorage(result.token);
          observer.next(result);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  register(email: string, password: string, name: string): Observable<{ user: User; token: string }> {
    return new Observable((observer) => {
      this.registerUseCase.execute(email, password, name).subscribe({
        next: (result) => {
          this.currentUserSubject.next(result.user);
          this.tokenSubject.next(result.token);
          this.isAuthenticatedSubject.next(true);
          this.saveUserToStorage(result.user);
          this.saveTokenToStorage(result.token);
          observer.next(result);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  logout(): Observable<void> {
    return new Observable((observer) => {
      this.logoutUseCase.execute().subscribe({
        next: () => {
          this.currentUserSubject.next(null);
          this.tokenSubject.next(null);
          this.isAuthenticatedSubject.next(false);
          this.clearStorage();
          observer.next();
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  setToken(token: string): void {
    this.tokenSubject.next(token);
    this.saveTokenToStorage(token);
  }

  setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
    this.isAuthenticatedSubject.next(true);
    this.saveUserToStorage(user);
  }
}

