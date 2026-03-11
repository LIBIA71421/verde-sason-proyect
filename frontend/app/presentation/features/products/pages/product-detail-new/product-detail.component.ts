import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../../../../application/services/product.service';
import { AuthService } from '../../../../../application/services/auth.service';
import { Product } from '../../../../../domain/entities/product';
import { Ingredient } from '../../../../../domain/entities/ingredient';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  product$ = this.productService.selectedProduct$;
  isAuthenticated = false;

  selectedIngredients: Ingredient[] = [];
  quantity = 1;
  notes = '';

  ngOnInit(): void {
    this.authService.isAuthenticated$.subscribe((isAuth) => {
      this.isAuthenticated = isAuth;
      if (isAuth) {
        const user = this.authService.getCurrentUser();
        if (user) {
        }
      }
    });

    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.productService.getProductDetail(productId).subscribe();
    }
  }

  toggleIngredient(ingredient: Ingredient): void {
    if (!ingredient.available) return;

    const index = this.selectedIngredients.findIndex(i => i.id === ingredient.id);
    if (index > -1) {
      this.selectedIngredients.splice(index, 1);
    } else {
      this.selectedIngredients.push(ingredient);
    }
  }

  isIngredientSelected(ingredient: Ingredient): boolean {
    return this.selectedIngredients.some(i => i.id === ingredient.id);
  }

  getIngredientsTotal(): number {
    return this.selectedIngredients.reduce((sum, ing) => sum + ing.price, 0);
  }

  calculateTotalPrice(product: Product): number {
    return product.price + this.getIngredientsTotal();
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(price || 0);
  }

  increaseQuantity(): void {
    if (this.quantity < 10) {
      this.quantity++;
    }
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(product: Product): void {
    const user = this.authService.getCurrentUser();
    if (!user) {
      this.router.navigate(['/auth/login'], {
        queryParams: { returnUrl: this.router.url }
      });
      return;
    }

    
  }
}
