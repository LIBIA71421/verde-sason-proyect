import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { PRODUCT_REPOSITORY, IProductRepository } from '../../repositories/product.repository';
import { Category } from '../../entities/category';

export class GetCategoriesUseCase {
  private productRepository = inject(PRODUCT_REPOSITORY);

  execute(): Observable<Category[]> {
    return this.productRepository.getCategories();
  }
}


