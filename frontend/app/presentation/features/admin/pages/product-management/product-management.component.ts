import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../../../../application/services/admin.service';
import { ProductService } from '../../../../../application/services/product.service';
import { Product } from '../../../../../domain/entities/product';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.css'],
})
export class ProductManagementComponent implements OnInit {
  private adminService = inject(AdminService);
  private productService = inject(ProductService);

  products$ = this.productService.products$;
  selectedProduct: Product | null = null;
  editMode = false;
  newPrice = 0;

  showCreateModal = false;
  isSavingProduct = false;

  newProduct = {
    name: '',
    description: '',
    price: 0,
    image: '',
    available: true,
    categoryId: '1',
    preparationTime: 10,
    calories: 0,
    rating: 0,
    reviews: 0,
  };

  ngOnInit(): void {
    this.productService.getAllProducts().subscribe();
  }

  toggleAvailability(product: Product): void {
    this.adminService.updateProductAvailability(product.id, !product.available).subscribe({
      next: () => {
        product.available = !product.available;
        alert('Disponibilidad actualizada');
      },
      error: () => {
        alert('Error al actualizar disponibilidad');
      },
    });
  }

  startEditPrice(product: Product): void {
    this.selectedProduct = product;
    this.newPrice = product.price;
    this.editMode = true;
  }

  savePrice(): void {
    if (this.selectedProduct && this.newPrice > 0) {
      this.adminService.updateProductPrice(this.selectedProduct.id, this.newPrice).subscribe({
        next: () => {
          if (this.selectedProduct) {
            this.selectedProduct.price = this.newPrice;
          }
          alert('Precio actualizado exitosamente');
          this.cancelEdit();
        },
        error: () => {
          alert('Error al actualizar el precio');
        },
      });
    }
  }

  cancelEdit(): void {
    this.selectedProduct = null;
    this.editMode = false;
    this.newPrice = 0;
  }

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    if (this.isSavingProduct) return;
    this.showCreateModal = false;
    this.resetNewProduct();
  }

  createProduct(): void {
    if (
      !this.newProduct.name.trim() ||
      !this.newProduct.description.trim() ||
      this.newProduct.price <= 0 ||
      !this.newProduct.image.trim()
    ) {
      alert('Completa todos los campos obligatorios');
      return;
    }

    this.isSavingProduct = true;

    const product: Product = {
      id: Date.now().toString(),
      name: this.newProduct.name.trim(),
      description: this.newProduct.description.trim(),
      price: Number(this.newProduct.price),
      image: this.newProduct.image.trim(),
      available: this.newProduct.available,
      categoryId: this.newProduct.categoryId,
      preparationTime: Number(this.newProduct.preparationTime) || 10,
      calories: Number(this.newProduct.calories) || 0,
      rating: Number(this.newProduct.rating) || 0,
      reviews: Number(this.newProduct.reviews) || 0,
      ingredients: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.productService.createProduct(product).subscribe({
      next: () => {
        this.isSavingProduct = false;
        alert('Producto agregado correctamente');
        this.closeCreateModal();
      },
      error: (err) => {
        this.isSavingProduct = false;
        console.error(err);
        alert('Error al guardar el producto');
      },
    });
  }

  resetNewProduct(): void {
    this.newProduct = {
      name: '',
      description: '',
      price: 0,
      image: '',
      available: true,
      categoryId: '1',
      preparationTime: 10,
      calories: 0,
      rating: 0,
      reviews: 0,
    };
  }

  formatPrice(price: number): string {
    return '$' + price.toFixed(2);
  }
}
