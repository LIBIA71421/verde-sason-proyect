import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { PRODUCT_REPOSITORY, IProductRepository } from '../../repositories/product.repository';
import { Product } from '../../entities/product';

export class GetProductDetailUseCase {
  private productRepository = inject(PRODUCT_REPOSITORY);

  execute(productId: string): Observable<Product> {
    return this.productRepository.getProductDetail(productId);
  }
}


