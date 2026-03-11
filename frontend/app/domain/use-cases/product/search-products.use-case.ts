import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { PRODUCT_REPOSITORY, IProductRepository } from '../../repositories/product.repository';
import { Product } from '../../entities/product';

export class SearchProductsUseCase {
  private productRepository = inject(PRODUCT_REPOSITORY);

  execute(query: string): Observable<Product[]> {
    return this.productRepository.searchProducts(query);
  }
}


