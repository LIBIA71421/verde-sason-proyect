import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { AUTH_REPOSITORY, IAuthRepository } from '../../repositories/auth.repository';
import { User } from '../../entities/user';

export class RegisterUseCase {
  private authRepository = inject(AUTH_REPOSITORY);

  execute(email: string, password: string, name: string): Observable<{ user: User; token: string }> {
    return this.authRepository.register(email, password, name);
  }
}


