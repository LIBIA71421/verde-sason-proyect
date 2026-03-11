import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { ADMIN_REPOSITORY } from '../../repositories/admin.repository';
import { User } from '../../entities/user';

export class UpdateUserRoleUseCase {
  private adminRepository = inject(ADMIN_REPOSITORY);

  execute(userId: string, role: string): Observable<User> {
    return this.adminRepository.updateUserRole(userId, role);
  }
}

