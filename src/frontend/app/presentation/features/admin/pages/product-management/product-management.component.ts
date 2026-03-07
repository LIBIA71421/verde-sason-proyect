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
  styleUrls: ['./product-management.component.css']
})
export class ProductManagementComponent implements OnInit {
  private adminService = inject(AdminService);
  private productService = inject(ProductService);

  products$ = this.productService.products$;
  selectedProduct: Product | null = null;
  editMode = false;
  newPrice = 0;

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

  formatPrice(price: number): string {
    return '$' + price.toFixed(2);
  }
}

