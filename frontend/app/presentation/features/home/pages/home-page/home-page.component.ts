import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../../../application/services/product.service';
import { Category } from '../../../../../domain/entities/category';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="home-container">
      <section class="hero">
        <div class="hero-content">
          <h1>Verde & Sason</h1>
          <p>Comida Saludable Deliciosa</p>
          <button class="btn-cta" routerLink="/products">Ver Menú</button>
        </div>
      </section>

      <section class="categories">
        <h2>Categorías</h2>
        <div class="categories-grid">
          <div *ngFor="let category of categories$ | async" class="category-card" [routerLink]="['/products']"
            [queryParams]="{ category: category.id }">
            <h3>{{ category.name }}</h3>
            <p>{{ category.description }}</p>
          </div>
        </div>
      </section>

      <section class="features">
        <h2>¿Por qué elegirnos?</h2>
        <div class="features-grid">
          <div class="feature-card">
            <h3>🥗 Ingredientes Frescos</h3>
            <p>Seleccionamos los mejores ingredientes locales y frescos</p>
          </div>
          <div class="feature-card">
            <h3>⚡ Rápido y Fácil</h3>
            <p>Ordena en línea y recibe tu comida en menos de 30 minutos</p>
          </div>
          <div class="feature-card">
            <h3>❤️ Nutritivo</h3>
            <p>Menús diseñados por nutricionistas para tu salud</p>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [
    `
      .home-container {
        width: 100%;
      }

      .hero {
        background: linear-gradient(135deg, #A8D8BA 0%, #7ECB8F 100%);
        color: white;
        padding: 80px 20px;
        text-align: center;
      }

      .hero-content h1 {
        font-size: 48px;
        margin-bottom: 10px;
      }

      .hero-content p {
        font-size: 24px;
        margin-bottom: 30px;
        opacity: 0.9;
      }

      .btn-cta {
        padding: 12px 30px;
        background: white;
        color: #7ECB8F;
        border: none;
        border-radius: 5px;
        font-weight: 600;
        cursor: pointer;
        font-size: 16px;
        transition: transform 0.2s;
      }

      .btn-cta:hover {
        transform: translateY(-2px);
      }

      .categories {
        padding: 60px 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .categories h2 {
        font-size: 36px;
        margin-bottom: 40px;
        text-align: center;
      }

      .categories-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
      }

      .category-card {
        background: #D9E8DB;
        padding: 20px;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s;
        text-decoration: none;
        color: inherit;
      }

      .category-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 25px rgba(168, 216, 186, 0.2);
      }

      .category-card h3 {
        margin-bottom: 10px;
        color: #2D6A4F;
      }

      .category-card p {
        color: #666;
        font-size: 14px;
      }

      .features {
        background: #F0F8F4;
        padding: 60px 20px;
      }

      .features h2 {
        font-size: 36px;
        margin-bottom: 40px;
        text-align: center;
      }

      .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .feature-card {
        background: white;
        padding: 30px;
        border-radius: 10px;
        text-align: center;
        box-shadow: 0 5px 15px rgba(168, 216, 186, 0.1);
        border-left: 4px solid #A8D8BA;
      }

      .feature-card h3 {
        margin-bottom: 15px;
        font-size: 20px;
        color: #2D6A4F;
      }

      .feature-card p {
        color: #666;
        line-height: 1.6;
      }
    `,
  ],
})
export class HomePageComponent implements OnInit {
  private productService = inject(ProductService);
  categories$ = this.productService.categories$;

  ngOnInit(): void {
    this.productService.getCategories().subscribe();
  }
}

