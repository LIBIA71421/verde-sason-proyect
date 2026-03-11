import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';
import { IAdminRepository } from '../../domain/repositories/admin.repository';
import { User, UserRole } from '../../domain/entities/user';
import { Product } from '../../domain/entities/product';
import { Category } from '../../domain/entities/category';

@Injectable({ providedIn: 'root' })
export class AdminApiAdapter implements IAdminRepository {
  private apiUrl = 'http://localhost:3000/api/admin';

  constructor(private http: HttpClient) {}

  // Mock data
  private mockUsers: User[] = [
    {
      id: '1',
      email: 'admin@verdesason.com',
      name: 'Administrador',
      role: 'ADMIN',
      phone: '+1234567890',
      createdAt: new Date('2026-01-01'),
      updatedAt: new Date('2026-01-01'),
    },
    {
      id: '2',
      email: 'cliente1@example.com',
      name: 'Juan Pérez',
      role: 'CLIENT',
      phone: '+1234567891',
      createdAt: new Date('2026-02-15'),
      updatedAt: new Date('2026-02-15'),
    },
    {
      id: '3',
      email: 'cliente2@example.com',
      name: 'María García',
      role: 'CLIENT',
      phone: '+1234567892',
      createdAt: new Date('2026-02-20'),
      updatedAt: new Date('2026-02-20'),
    },
  ];

  


  getAllUsers(): Observable<User[]> {
    return of(this.mockUsers).pipe(delay(300));
    // return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  getUserById(userId: string): Observable<User> {
    const user = this.mockUsers.find(u => u.id === userId);
    return of(user || this.mockUsers[0]).pipe(delay(300));
    // return this.http.get<User>(`${this.apiUrl}/users/${userId}`);
  }

  updateUserRole(userId: string, role: string): Observable<User> {
    const user = this.mockUsers.find(u => u.id === userId);
    if (user) {
      user.role = role as UserRole;
      user.updatedAt = new Date();
    }
    return of(user || this.mockUsers[0]).pipe(delay(300));
    // return this.http.put<User>(`${this.apiUrl}/users/${userId}/role`, { role });
  }

  deleteUser(userId: string): Observable<void> {
    const index = this.mockUsers.findIndex(u => u.id === userId);
    if (index > -1) {
      this.mockUsers.splice(index, 1);
    }
    return of(void 0).pipe(delay(300));
    // return this.http.delete<void>(`${this.apiUrl}/users/${userId}`);
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    const newProduct: Product = {
      id: 'prod-' + Date.now(),
      name: product.name || '',
      description: product.description || '',
      price: product.price || 0,
      categoryId: product.categoryId || '',
      image: product.image || '',
      available: product.available ?? true,
      ingredients: product.ingredients || [],
      preparationTime: product.preparationTime || 10,
      calories: product.calories,
      rating: product.rating,
      reviews: product.reviews,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return of(newProduct).pipe(delay(300));
    // return this.http.post<Product>(`${this.apiUrl}/products`, product);
  }

  updateProduct(productId: string, product: Partial<Product>): Observable<Product> {
    const updatedProduct: Product = {
      id: productId,
      name: product.name || '',
      description: product.description || '',
      price: product.price || 0,
      categoryId: product.categoryId || '',
      image: product.image || '',
      available: product.available ?? true,
      ingredients: product.ingredients || [],
      preparationTime: product.preparationTime || 10,
      calories: product.calories,
      rating: product.rating,
      reviews: product.reviews,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return of(updatedProduct).pipe(delay(300));
    // return this.http.put<Product>(`${this.apiUrl}/products/${productId}`, product);
  }

  deleteProduct(productId: string): Observable<void> {
    return of(void 0).pipe(delay(300));
    // return this.http.delete<void>(`${this.apiUrl}/products/${productId}`);
  }

  updateProductAvailability(productId: string, available: boolean): Observable<Product> {
    return this.updateProduct(productId, { available });
  }

  updateProductPrice(productId: string, price: number): Observable<Product> {
    return this.updateProduct(productId, { price });
  }

  createCategory(category: Partial<Category>): Observable<Category> {
    const newCategory: Category = {
      id: 'cat-' + Date.now(),
      name: category.name || '',
      description: category.description || '',
      order: category.order || 0,
      image: category.image,
    };
    return of(newCategory).pipe(delay(300));
    // return this.http.post<Category>(`${this.apiUrl}/categories`, category);
  }

  updateCategory(categoryId: string, category: Partial<Category>): Observable<Category> {
    const updatedCategory: Category = {
      id: categoryId,
      name: category.name || '',
      description: category.description || '',
      order: category.order || 0,
      image: category.image,
    };
    return of(updatedCategory).pipe(delay(300));
    // return this.http.put<Category>(`${this.apiUrl}/categories/${categoryId}`, category);
  }

  deleteCategory(categoryId: string): Observable<void> {
    return of(void 0).pipe(delay(300));
    // return this.http.delete<void>(`${this.apiUrl}/categories/${categoryId}`);
  }

  

 

  
}

