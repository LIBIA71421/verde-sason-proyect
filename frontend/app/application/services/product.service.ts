import { Observable, BehaviorSubject } from 'rxjs';
import { inject, Injectable } from '@angular/core';
import { GetCategoriesUseCase } from '../../domain/use-cases/product/get-categories.use-case';
import { GetProductsUseCase } from '../../domain/use-cases/product/get-products.use-case';
import { GetProductDetailUseCase } from '../../domain/use-cases/product/get-product-detail.use-case';
import { SearchProductsUseCase } from '../../domain/use-cases/product/search-products.use-case';
import { Product } from '../../domain/entities/product';
import { Category } from '../../domain/entities/category';
import { ProductApiAdapter } from '../../infrastructure/api/product.api.adapter';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private getCategoriesUseCase = inject(GetCategoriesUseCase);
  private getProductsUseCase = inject(GetProductsUseCase);
  private getProductDetailUseCase = inject(GetProductDetailUseCase);
  private searchProductsUseCase = inject(SearchProductsUseCase);
  private productApiAdapter = inject(ProductApiAdapter);

  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private productsSubject = new BehaviorSubject<Product[]>([]);
  private selectedProductSubject = new BehaviorSubject<Product | null>(null);
  private searchResultsSubject = new BehaviorSubject<Product[]>([]);

  categories$ = this.categoriesSubject.asObservable();
  products$ = this.productsSubject.asObservable();
  selectedProduct$ = this.selectedProductSubject.asObservable();
  searchResults$ = this.searchResultsSubject.asObservable();

  getCategories(): Observable<Category[]> {
    return new Observable((observer) => {
      this.getCategoriesUseCase.execute().subscribe({
        next: (categories) => {
          this.categoriesSubject.next(categories);
          observer.next(categories);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  getProductsByCategory(categoryId: string): Observable<Product[]> {
    return new Observable((observer) => {
      this.getProductsUseCase.executeByCategoryId(categoryId).subscribe({
        next: (products) => {
          this.productsSubject.next(products);
          observer.next(products);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  getAllProducts(): Observable<Product[]> {
    return new Observable((observer) => {
      this.getProductsUseCase.executeAll().subscribe({
        next: (products) => {
          this.productsSubject.next(products);
          observer.next(products);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  getProductDetail(productId: string): Observable<Product> {
    return new Observable((observer) => {
      this.getProductDetailUseCase.execute(productId).subscribe({
        next: (product) => {
          this.selectedProductSubject.next(product);
          observer.next(product);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  searchProducts(query: string): Observable<Product[]> {
    return new Observable((observer) => {
      this.searchProductsUseCase.execute(query).subscribe({
        next: (products) => {
          this.searchResultsSubject.next(products);
          observer.next(products);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }

  createProduct(product: Product): Observable<Product> {
    return new Observable((observer) => {
      this.productApiAdapter.createProduct(product).subscribe({
        next: (createdProduct) => {
          const currentProducts = this.productsSubject.value;
          this.productsSubject.next([createdProduct, ...currentProducts]);
          observer.next(createdProduct);
          observer.complete();
        },
        error: (err) => observer.error(err),
      });
    });
  }
}
