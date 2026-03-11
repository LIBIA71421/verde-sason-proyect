import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { User } from '../entities/user';

export interface IAuthRepository {
  login(email: string, password: string): Observable<{ user: User; token: string }>;
  register(email: string, password: string, name: string): Observable<{ user: User; token: string }>;
  logout(): Observable<void>;
  getCurrentUser(): Observable<User | null>;
  refreshToken(token: string): Observable<{ token: string }>;
  isAuthenticated(): Observable<boolean>;
}

export const AUTH_REPOSITORY = new InjectionToken<IAuthRepository>('AuthRepository');


