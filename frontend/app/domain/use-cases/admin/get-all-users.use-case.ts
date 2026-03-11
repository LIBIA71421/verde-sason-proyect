import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { ADMIN_REPOSITORY } from '../../repositories/admin.repository';
import { User } from '../../entities/user';

export class GetAllUsersUseCase {
  private adminRepository = inject(ADMIN_REPOSITORY);

  execute(): Observable<User[]> {
    return this.adminRepository.getAllUsers();
  }
}

