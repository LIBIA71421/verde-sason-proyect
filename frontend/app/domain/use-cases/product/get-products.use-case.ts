import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { PRODUCT_REPOSITORY, IProductRepository } from '../../repositories/product.repository';
import { Product } from '../../entities/product';

export class GetProductsUseCase {
  private productRepository = inject(PRODUCT_REPOSITORY);

  executeByCategoryId(categoryId: string): Observable<Product[]> {
    return this.productRepository.getProductsByCategory(categoryId);
  }

  executeAll(): Observable<Product[]> {
    return this.productRepository.getAllProducts();
  }
}


