import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../application/services/producto.service';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  readonly svc = inject(ProductoService);

  productos: Producto[] = [];
  editando: Producto | null = null;
  form: Producto = this.formVacio();

  selectedProduct: Producto | null = null;
  editMode = false;
  newPrice = 0;

  showCreateModal = false;
  isSavingProduct = false;

  newProduct = {
    nombre: '',
    descripcion: '',
    precio: 0,
    image: '',
    disponible: true,
    categoryId: '1',
    preparationTime: 10,
    calories: 0,
    rating: 0,
    reviews: 0,
  };

  ngOnInit() {
    this.svc.getProductos().subscribe(data => this.productos = data);
  }

  formVacio(): Producto {
    return { nombre: '', descripcion: '', precio: 0, imagen:'', categoria: '', disponible: true };
  }

  guardar() {
    if (this.editando?.id) {
      this.svc.updateProducto(this.editando.id, this.form);
    } else {
      this.svc.addProducto(this.form);
    }
    this.cancelar();

    if (!this.editando) {
      this.closeCreateModal();
    }
    // o simplemente siempre cerrarlo:
    this.closeCreateModal();
  }

  editar(p: Producto) {
    this.editando = p;
    this.form = { ...p };
  }

  eliminar(id: string) {
    if (confirm('¿Eliminar producto?')) this.svc.deleteProducto(id);
  }

  cancelar() {
    this.editando = null;
    this.form = this.formVacio();
  }

  formatPrice(precio: number): string {
    return '$' + precio.toFixed(2);
  }

  startEditPrice(product: Producto): void {
    this.selectedProduct = product;
    this.newPrice = product.precio;
    this.editMode = true;
  }

  closeCreateModal(): void {
    if (this.isSavingProduct) return;
    this.showCreateModal = false;
    this.resetNewProduct();
  }

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  resetNewProduct(): void {
    this.newProduct = {
      nombre: '',
      descripcion: '',
      precio: 0,
      image: '',
      disponible: true,
      categoryId: '1',
      preparationTime: 10,
      calories: 0,
      rating: 0,
      reviews: 0,
    };
  }


  savePrice(): void {
    if (this.selectedProduct?.id) {
      this.svc.updateProducto(this.selectedProduct.id, { precio: this.newPrice });
    }
    this.selectedProduct = null;
    this.editMode = false;
    this.newPrice = 0;
  }

  cancelEdit(): void {
    this.selectedProduct = null;
    this.editMode = false;
    this.newPrice = 0;
  }

  toggleAvailability(p: Producto): void {
    if (p.id) {
      this.svc.updateProducto(p.id, { disponible: !p.disponible });
    }
  }


}
