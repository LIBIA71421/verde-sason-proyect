import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';
import { IAuthRepository } from '../../domain/repositories/auth.repository';
import { User, UserRole } from '../../domain/entities/user';

@Injectable({ providedIn: 'root' })
export class AuthApiAdapter implements IAuthRepository {
  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<{ user: User; token: string }> {
    // Mock implementation - replace with actual HTTP call
    const isAdmin = email === 'admin@verdesason.com';
    const isChef = email === 'chef@verdesason.com';
    const isDelivery = email === 'delivery@verdesason.com';

    let userRole: UserRole = 'CLIENT';
    let userId = '1';
    let userName = 'Test User';
    let userPhone: string | undefined = undefined;

    if (isAdmin) {
      userRole = 'ADMIN';
      userId = 'admin-1';
      userName = 'Administrador';
      userPhone = '+1234567890';
    } else if (isChef) {
      userRole = 'CHEF';
      userId = 'chef-1';
      userName = 'Chef Principal';
      userPhone = '+1234567891';
    } else if (isDelivery) {
      userRole = 'DELIVERY';
      userId = 'delivery-1';
      userName = 'Repartidor';
      userPhone = '+1234567892';
    }

    return of({
      user: {
        id: userId,
        email: email,
        name: userName,
        role: userRole,
        phone: userPhone,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      token: 'mock-token-' + Date.now(),
    }).pipe(delay(500));
    // return this.http.post<{ user: User; token: string }>(`${this.apiUrl}/login`, { email, password });
  }

  register(email: string, password: string, name: string): Observable<{ user: User; token: string }> {
    // Mock implementation - replace with actual HTTP call
    const userRole: UserRole = 'CLIENT';

    return of({
      user: {
        id: '1',
        email: email,
        name: name,
        role: userRole,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      token: 'mock-token-' + Date.now(),
    }).pipe(delay(500));
    // return this.http.post<{ user: User; token: string }>(`${this.apiUrl}/register`, { email, password, name });
  }

  logout(): Observable<void> {
    return of(void 0).pipe(delay(300));
    // return this.http.post<void>(`${this.apiUrl}/logout`, {});
  }

  getCurrentUser(): Observable<User | null> {
    return of(null);
    // return this.http.get<User>(`${this.apiUrl}/me`);
  }

  refreshToken(token: string): Observable<{ token: string }> {
    return of({ token: 'new-mock-token-' + Date.now() }).pipe(delay(300));
    // return this.http.post<{ token: string }>(`${this.apiUrl}/refresh`, { token });
  }

  isAuthenticated(): Observable<boolean> {
    return of(false);
  }
}

