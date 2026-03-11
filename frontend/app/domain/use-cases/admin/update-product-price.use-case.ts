import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { ADMIN_REPOSITORY } from '../../repositories/admin.repository';
import { Product } from '../../entities/product';

export class UpdateProductPriceUseCase {
  private adminRepository = inject(ADMIN_REPOSITORY);

  execute(productId: string, price: number): Observable<Product> {
    return this.adminRepository.updateProductPrice(productId, price);
  }
}

