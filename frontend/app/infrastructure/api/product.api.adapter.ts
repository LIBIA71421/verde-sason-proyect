import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, of } from 'rxjs';
import { IProductRepository } from '../../domain/repositories/product.repository';
import { Product } from '../../domain/entities/product';
import { Category } from '../../domain/entities/category';
import { Ingredient } from '../../domain/entities/ingredient';

@Injectable({ providedIn: 'root' })
export class ProductApiAdapter implements IProductRepository {
  private apiUrl = 'http://localhost:3000/api/products';
  private storageKey = 'verdeSasonProducts';

  constructor(private http: HttpClient) {}

  private mockIngredients: Ingredient[] = [
    { id: '1', name: 'Aguacate', price: 2.0, available: true, description: 'Fresco y cremoso' },
    { id: '2', name: 'Pollo a la parrilla', price: 3.5, available: true, description: 'Jugoso y saludable' },
    { id: '3', name: 'Queso feta', price: 1.5, available: true, description: 'Sabor mediterráneo' },
    { id: '4', name: 'Tomate cherry', price: 1.0, available: true, description: 'Dulce y jugoso' },
    { id: '5', name: 'Pepino', price: 0.5, available: true, description: 'Crujiente y refrescante' },
    { id: '6', name: 'Cebolla morada', price: 0.5, available: true, description: 'Suave y aromática' },
    { id: '7', name: 'Aderezo César', price: 1.0, available: true, description: 'Cremoso clásico' },
    { id: '8', name: 'Croutons', price: 0.8, available: true, description: 'Crujientes caseros' },
    { id: '9', name: 'Salmón', price: 5.0, available: true, description: 'Rico en omega-3' },
    { id: '10', name: 'Espinaca', price: 1.0, available: true, description: 'Fresca y nutritiva' },
  ];

  private initialMockProducts: Product[] = [
    {
      id: '1',
      name: 'Ensalada César',
      description: 'Clásica ensalada con lechuga romana, pollo a la parrilla, queso parmesano y croutons',
      price: 12.99,
      categoryId: '1',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500',
      available: true,
      ingredients: [this.mockIngredients[1], this.mockIngredients[6], this.mockIngredients[7]],
      preparationTime: 10,
      calories: 350,
      rating: 4.8,
      reviews: 156,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      name: 'Bowl de Quinoa',
      description: 'Bowl nutritivo con quinoa, aguacate, tomate cherry, pepino y aderezo de limón',
      price: 11.99,
      categoryId: '2',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500',
      available: true,
      ingredients: [this.mockIngredients[0], this.mockIngredients[3], this.mockIngredients[4]],
      preparationTime: 12,
      calories: 420,
      rating: 4.6,
      reviews: 89,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      name: 'Smoothie Verde',
      description: 'Batido refrescante con espinaca, plátano, manzana verde y leche de almendras',
      price: 8.99,
      categoryId: '3',
      image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500',
      available: true,
      ingredients: [this.mockIngredients[9]],
      preparationTime: 5,
      calories: 220,
      rating: 4.9,
      reviews: 234,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      name: 'Bowl Mediterráneo',
      description: 'Bowl fresco con hummus, falafel, ensalada griega y pan pita integral',
      price: 13.99,
      categoryId: '2',
      image: 'https://images.unsplash.com/photo-1529059997568-3d847b1154f0?w=500',
      available: true,
      ingredients: [this.mockIngredients[2], this.mockIngredients[3], this.mockIngredients[5]],
      preparationTime: 15,
      calories: 480,
      rating: 4.7,
      reviews: 112,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '5',
      name: 'Ensalada de Salmón',
      description: 'Ensalada gourmet con salmón a la parrilla, rúcula, aguacate y vinagreta balsámica',
      price: 15.99,
      categoryId: '1',
      image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500',
      available: true,
      ingredients: [this.mockIngredients[8], this.mockIngredients[0], this.mockIngredients[3]],
      preparationTime: 14,
      calories: 520,
      rating: 4.9,
      reviews: 198,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '6',
      name: 'Smoothie Tropical',
      description: 'Mezcla exótica de mango, piña, coco y jugo de naranja natural',
      price: 9.49,
      categoryId: '3',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
      available: true,
      ingredients: [],
      preparationTime: 5,
      calories: 280,
      rating: 4.8,
      reviews: 167,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '7',
      name: 'Bowl Protein Power',
      description: 'Bowl alto en proteína con pollo, quinoa, brócoli, huevo y almendras',
      price: 14.49,
      categoryId: '2',
      image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=500',
      available: true,
      ingredients: [this.mockIngredients[1]],
      preparationTime: 16,
      calories: 550,
      rating: 4.7,
      reviews: 143,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '8',
      name: 'Ensalada Caprese',
      description: 'Ensalada italiana con tomate, mozzarella fresca, albahaca y aceite de oliva',
      price: 10.99,
      categoryId: '1',
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500',
      available: true,
      ingredients: [this.mockIngredients[3], this.mockIngredients[2]],
      preparationTime: 8,
      calories: 320,
      rating: 4.6,
      reviews: 97,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  private mockCategories: Category[] = [
    {
      id: '1',
      name: 'Ensaladas',
      description: 'Ensaladas frescas y nutritivas',
      order: 1,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300',
    },
    {
      id: '2',
      name: 'Bowls',
      description: 'Bowls saludables y completos',
      order: 2,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300',
    },
    {
      id: '3',
      name: 'Smoothies',
      description: 'Bebidas refrescantes y nutritivas',
      order: 3,
      image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=300',
    },
  ];

  private ensureStorageInitialized(): void {
    const existing = localStorage.getItem(this.storageKey);
    if (!existing) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.initialMockProducts));
    }
  }

  private getStoredProducts(): Product[] {
    this.ensureStorageInitialized();
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as Product[];
    return parsed.map((p) => ({
      ...p,
      createdAt: new Date(p.createdAt),
      updatedAt: new Date(p.updatedAt),
    }));
  }

  private saveStoredProducts(products: Product[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(products));
  }

  getCategories(): Observable<Category[]> {
    return of(this.mockCategories).pipe(delay(300));
  }

  getProductsByCategory(categoryId: string): Observable<Product[]> {
    const filtered = this.getStoredProducts().filter((p) => p.categoryId === categoryId);
    return of(filtered).pipe(delay(300));
  }

  getProductDetail(productId: string): Observable<Product> {
    const products = this.getStoredProducts();
    const product = products.find((p) => p.id === productId);
    return of(product || products[0]).pipe(delay(300));
  }

  searchProducts(query: string): Observable<Product[]> {
    const lowerQuery = query.toLowerCase();
    const filtered = this.getStoredProducts().filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery),
    );
    return of(filtered).pipe(delay(300));
  }

  getAllProducts(): Observable<Product[]> {
    return of(this.getStoredProducts()).pipe(delay(300));
  }

  getFeaturedProducts(): Observable<Product[]> {
    const featured = this.getStoredProducts().filter((p) => p.rating && p.rating >= 4.8);
    return of(featured).pipe(delay(300));
  }

  createProduct(product: Product): Observable<Product> {
    const products = this.getStoredProducts();
    const newProduct: Product = {
      ...product,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    products.unshift(newProduct);
    this.saveStoredProducts(products);

    return of(newProduct).pipe(delay(300));
    // Cuando tengas backend real:
    // return this.http.post<Product>(this.apiUrl, product);
  }
}
