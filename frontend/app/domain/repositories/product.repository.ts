import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';
import { Product } from '../entities/product';
import { Category } from '../entities/category';

export interface IProductRepository {
  getCategories(): Observable<Category[]>;
  getProductsByCategory(categoryId: string): Observable<Product[]>;
  getProductDetail(productId: string): Observable<Product>;
  searchProducts(query: string): Observable<Product[]>;
  getAllProducts(): Observable<Product[]>;
  getFeaturedProducts(): Observable<Product[]>;
}

export const PRODUCT_REPOSITORY = new InjectionToken<IProductRepository>('ProductRepository');


