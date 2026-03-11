import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { ADMIN_REPOSITORY } from '../../repositories/admin.repository';
import { Product } from '../../entities/product';

export class UpdateProductAvailabilityUseCase {
  private adminRepository = inject(ADMIN_REPOSITORY);

  execute(productId: string, available: boolean): Observable<Product> {
    return this.adminRepository.updateProductAvailability(productId, available);
  }
}

