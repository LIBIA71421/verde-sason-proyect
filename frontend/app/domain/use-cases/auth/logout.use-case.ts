import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { AUTH_REPOSITORY, IAuthRepository } from '../../repositories/auth.repository';

export class LogoutUseCase {
  private authRepository = inject(AUTH_REPOSITORY);

  execute(): Observable<void> {
    return this.authRepository.logout();
  }
}


