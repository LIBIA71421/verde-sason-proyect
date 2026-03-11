import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../../../application/services/product.service';
import { AuthService } from '../../../../../application/services/auth.service';
import { Product } from '../../../../../domain/entities/product';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="products-container">
      <div class="products-header">
        <h1>Nuestros Productos</h1>
        <div class="filters">
          <input
            type="text"
            placeholder="Buscar productos..."
            class="search-input"
            (keyup)="onSearch($event)"
          />
        </div>
      </div>

      <div class="products-grid">
        <div *ngFor="let product of products$ | async" class="product-card">
          <div class="product-card-image" [routerLink]="['/products', product.id]">
            <img [src]="product.image" [alt]="product.name" />
            <div class="product-overlay">
              <span class="view-details">Ver Detalles</span>
            </div>
          </div>
          <div class="product-info">
            <h3 [routerLink]="['/products', product.id]">{{ product.name }}</h3>
            <p>{{ product.description }}</p>
            <div class="product-meta">
              <span *ngIf="product.preparationTime" class="prep-time">
                🕐 {{ product.preparationTime }} min
              </span>
              <span *ngIf="product.calories" class="calories">
                🔥 {{ product.calories }} kcal
              </span>
            </div>
            <div class="product-footer">
              <div class="price-section">
                <span class="price">{{ formatBOB(product.price) }}</span>
                <span *ngIf="product.rating" class="rating">⭐ {{ product.rating }}</span>
              </div>
              <button
                class="btn-add"
                (click)="addToCart(product)"
                [disabled]="!isAuthenticated || !product.available"
                [title]="!isAuthenticated ? 'Inicia sesión para añadir' : !product.available ? 'No disponible' : 'Añadir al carrito'"
              >
                🛒 Añadir
              </button>
            </div>
          </div>
        </div>
      </div>

      

      <!-- Empty State -->
      <div *ngIf="(products$ | async)?.length === 0" class="empty-state">
        <p>No se encontraron productos</p>
      </div>

      <!-- Loading State -->
      <div *ngIf="!(products$ | async)" class="loading-state">
        <p>Cargando productos...</p>
      </div>
    </div>
  `,
  styles: [
    `
      .products-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 40px 20px;
      }

      .products-header {
        margin-bottom: 40px;
      }

      .products-header h1 {
        font-size: 36px;
        margin-bottom: 20px;
        color: #2d6a4f;
      }

      .filters {
        display: flex;
        gap: 10px;
      }

      .search-input {
        flex: 1;
        max-width: 400px;
        padding: 12px 20px;
        border: 2px solid #d9e8db;
        border-radius: 8px;
        font-size: 16px;
        transition: all 0.3s;
      }

      .search-input:focus {
        outline: none;
        border-color: #7ecb8f;
        box-shadow: 0 0 0 4px rgba(126, 203, 143, 0.16);
      }

      .products-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 25px;
      }

      .product-card {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(45, 106, 79, 0.12);
        transition: all 0.3s ease;
        display: flex;
        flex-direction: column;
      }

      .product-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 24px rgba(45, 106, 79, 0.2);
      }

      .product-card-image {
        position: relative;
        overflow: hidden;
        cursor: pointer;
        height: 220px;
      }

      .product-card-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.3s ease;
      }

      .product-card:hover .product-card-image img {
        transform: scale(1.1);
      }

      .product-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(45, 106, 79, 0.84);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .product-card:hover .product-overlay {
        opacity: 1;
      }

      .view-details {
        color: white;
        font-size: 18px;
        font-weight: 600;
        padding: 12px 24px;
        border: 2px solid white;
        border-radius: 8px;
        transition: all 0.2s;
      }

      .view-details:hover {
        background: white;
        color: #2d6a4f;
      }

      .product-info {
        padding: 20px;
        display: flex;
        flex-direction: column;
        flex: 1;
      }

      .product-info h3 {
        margin-bottom: 10px;
        color: #2d6a4f;
        font-size: 20px;
        cursor: pointer;
        transition: color 0.2s;
      }

      .product-info h3:hover {
        color: #7ecb8f;
      }

      .product-info p {
        font-size: 14px;
        color: #666;
        margin-bottom: 12px;
        line-height: 1.5;
        height: 42px;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .product-meta {
        display: flex;
        gap: 15px;
        margin-bottom: 15px;
        font-size: 13px;
        color: #6f7f77;
      }

      .product-meta span {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .product-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: auto;
        padding-top: 12px;
        border-top: 1px solid #e6efe9;
      }

      .price-section {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .price {
        font-size: 24px;
        font-weight: 700;
        color: #2d6a4f;
      }

      .rating {
        font-size: 13px;
        color: #ffa500;
      }

      .btn-add {
        padding: 10px 18px;
        background: linear-gradient(135deg, #a8d8ba 0%, #7ecb8f 100%);
        color: #1f4d39;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 700;
        font-size: 14px;
        transition: all 0.2s;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .btn-add:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(45, 106, 79, 0.28);
      }

      .btn-add:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
      }

      .floating-cart {
        position: fixed;
        right: 24px;
        bottom: 24px;
        background: #2d6a4f;
        color: white;
        text-decoration: none;
        font-weight: 700;
        padding: 12px 16px;
        border-radius: 999px;
        box-shadow: 0 8px 16px rgba(45, 106, 79, 0.3);
        z-index: 20;
      }

      .floating-cart:hover {
        background: #24563f;
      }

      .empty-state,
      .loading-state {
        text-align: center;
        padding: 80px 20px;
        font-size: 18px;
        color: #999;
      }

      .empty-state p,
      .loading-state p {
        margin: 0;
      }

      @media (max-width: 768px) {
        .products-grid {
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 20px;
        }

        .products-header h1 {
          font-size: 28px;
        }

        .search-input {
          max-width: 100%;
        }

        .floating-cart {
          right: 16px;
          bottom: 16px;
          font-size: 14px;
          padding: 10px 14px;
        }
      }
    `,
  ],
})
export class ProductsListComponent implements OnInit {
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);

  products$ = this.productService.products$;
  isAuthenticated = false;

  ngOnInit(): void {
    this.authService.isAuthenticated$.subscribe((isAuth) => {
      this.isAuthenticated = isAuth;
      if (isAuth) {
        const user = this.authService.getCurrentUser();
        if (user) {
        }
      }
    });

    this.productService.getAllProducts().subscribe();

    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        this.productService.getProductsByCategory(params['category']).subscribe();
      }
    });
  }

  formatBOB(value: number): string {
    return new Intl.NumberFormat('es-BO', { style: 'currency', currency: 'BOB' }).format(value || 0);
  }

  onSearch(event: any): void {
    const query = event.target.value;
    if (query.trim()) {
      this.productService.searchProducts(query).subscribe();
    }
  }

  addToCart(product: Product): void {
    const user = this.authService.getCurrentUser();
    if (!user) {
      alert('Debes iniciar sesión para añadir productos al carrito');
      return;
    }

    

    
  }
}

