import { Injectable, inject } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { User } from '../../domain/entities/user';
import { Product } from '../../domain/entities/product';
import { Category } from '../../domain/entities/category';
import { GetAllUsersUseCase } from '../../domain/use-cases/admin/get-all-users.use-case';
import { UpdateUserRoleUseCase } from '../../domain/use-cases/admin/update-user-role.use-case';
import { UpdateProductPriceUseCase } from '../../domain/use-cases/admin/update-product-price.use-case';
import { UpdateProductAvailabilityUseCase } from '../../domain/use-cases/admin/update-product-availability.use-case';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private getAllUsersUseCase = inject(GetAllUsersUseCase);
  private updateUserRoleUseCase = inject(UpdateUserRoleUseCase);
  private updateProductPriceUseCase = inject(UpdateProductPriceUseCase);
  private updateProductAvailabilityUseCase = inject(UpdateProductAvailabilityUseCase);

  // State management
  private usersSubject = new BehaviorSubject<User[]>([]);

  
  users$ = this.usersSubject.asObservable();

 

  // User Management
  getAllUsers(): Observable<User[]> {
    return this.getAllUsersUseCase.execute().pipe(
      tap(users => this.usersSubject.next(users))
    );
  }

  updateUserRole(userId: string, role: string): Observable<User> {
    return this.updateUserRoleUseCase.execute(userId, role).pipe(
      tap(updatedUser => {
        const users = this.usersSubject.value;
        const index = users.findIndex(u => u.id === userId);
        if (index > -1) {
          users[index] = updatedUser;
          this.usersSubject.next([...users]);
        }
      })
    );
  }

  // Product Management
  updateProductPrice(productId: string, price: number): Observable<Product> {
    return this.updateProductPriceUseCase.execute(productId, price);
  }

  updateProductAvailability(productId: string, available: boolean): Observable<Product> {
    return this.updateProductAvailabilityUseCase.execute(productId, available);
  }

  
}

