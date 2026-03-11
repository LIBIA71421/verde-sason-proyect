import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { User } from '../entities/user';

export interface IUserRepository {
  getUserProfile(userId: string): Observable<User>;
  updateUserProfile(userId: string, user: Partial<User>): Observable<User>;
}

export const USER_REPOSITORY = new InjectionToken<IUserRepository>('UserRepository');


