import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../entities/user';
import { Product } from '../entities/product';
import { Category } from '../entities/category';

export const ADMIN_REPOSITORY = new InjectionToken<IAdminRepository>('AdminRepository');

export interface IAdminRepository {
  

  // User Management
  getAllUsers(): Observable<User[]>;
  getUserById(userId: string): Observable<User>;
  updateUserRole(userId: string, role: string): Observable<User>;
  deleteUser(userId: string): Observable<void>;

  // Product Management
  createProduct(product: Partial<Product>): Observable<Product>;
  updateProduct(productId: string, product: Partial<Product>): Observable<Product>;
  deleteProduct(productId: string): Observable<void>;
  updateProductAvailability(productId: string, available: boolean): Observable<Product>;
  updateProductPrice(productId: string, price: number): Observable<Product>;

  // Category Management
  createCategory(category: Partial<Category>): Observable<Category>;
  updateCategory(categoryId: string, category: Partial<Category>): Observable<Category>;
  deleteCategory(categoryId: string): Observable<void>;

  
}

