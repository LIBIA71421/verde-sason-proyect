import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';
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

  nuevoIngrediente: string = '';

  // ── Errores de validación ──────────────────────────────────────
  formErrors: { [key: string]: string } = {};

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
    return {
      nombre: '',
      descripcion: '',
      precio: 0,
      imagen: '',
      categoria: '',
      disponible: true,
      ingredientes: []   // ← array vacío por defecto
    };
  }

  // ── Ingredientes ──────────────────────────────────────────────
  agregarIngrediente(): void {
    const ing = this.nuevoIngrediente.trim();
    if (!ing) return;

    if (!this.form.ingredientes) this.form.ingredientes = [];

    if (this.form.ingredientes.includes(ing)) {
      this.formErrors['ingredientes'] = 'Este ingrediente ya fue agregado.';
      return;
    }
    if (ing.length > 40) {
      this.formErrors['ingredientes'] = 'El ingrediente no puede superar 40 caracteres.';
      return;
    }

    this.form.ingredientes.push(ing);
    this.nuevoIngrediente = '';
    delete this.formErrors['ingredientes'];
  }

  eliminarIngrediente(index: number): void {
    this.form.ingredientes?.splice(index, 1);
  }

  onIngredienteKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.agregarIngrediente();
    }
  }

  // ── Validación principal ───────────────────────────────────────
  validarFormulario(): boolean {
    this.formErrors = {};

    // Nombre
    if (!this.form.nombre?.trim()) {
      this.formErrors['nombre'] = 'El nombre es obligatorio.';
    } else if (this.form.nombre.trim().length < 3) {
      this.formErrors['nombre'] = 'El nombre debe tener al menos 3 caracteres.';
    } else if (this.form.nombre.trim().length > 60) {
      this.formErrors['nombre'] = 'El nombre no puede superar los 60 caracteres.';
    }

    // Descripción
    if (!this.form.descripcion?.trim()) {
      this.formErrors['descripcion'] = 'La descripción es obligatoria.';
    } else if (this.form.descripcion.trim().length < 10) {
      this.formErrors['descripcion'] = 'La descripción debe tener al menos 10 caracteres.';
    } else if (this.form.descripcion.trim().length > 200) {
      this.formErrors['descripcion'] = 'La descripción no puede superar los 200 caracteres.';
    }

    // Precio
    if (this.form.precio === null || this.form.precio === undefined || this.form.precio === 0) {
      this.formErrors['precio'] = 'El precio es obligatorio y debe ser mayor a 0.';
    } else if (this.form.precio < 0) {
      this.formErrors['precio'] = 'El precio no puede ser negativo.';
    } else if (this.form.precio > 9999) {
      this.formErrors['precio'] = 'El precio no puede superar Bs. 9999.';
    }

    // Imagen (URL)
    if (!this.form.imagen?.trim()) {
      this.formErrors['imagen'] = 'La URL de la imagen es obligatoria.';
    } else if (!this.esUrlValida(this.form.imagen.trim())) {
      this.formErrors['imagen'] = 'Ingresa una URL válida (debe comenzar con http:// o https://).';
    }

    // Categoría
    if (!this.form.categoria?.trim()) {
      this.formErrors['categoria'] = 'Debes seleccionar una categoría.';
    }

    return Object.keys(this.formErrors).length === 0;
  }

  // ── Helpers ───────────────────────────────────────────────────
  private esUrlValida(url: string): boolean {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  limpiarError(campo: string): void {
    if (this.formErrors[campo]) {
      delete this.formErrors[campo];
    }
  }

  hayErrores(): boolean {
    return Object.keys(this.formErrors).length > 0;
  }

  // ── CRUD ──────────────────────────────────────────────────────
  guardar() {
    if (!this.validarFormulario()) return;

    if (this.editando?.id) {
      this.svc.updateProducto(this.editando.id, this.form);
    } else {
      this.svc.addProducto(this.form);
    }

    this.cancelar();
    this.closeCreateModal();
  }

  editar(p: Producto) {
    this.editando = p;
    this.form = { ...p, ingredientes: p.ingredientes ? [...p.ingredientes] : [] };
    this.formErrors = {};
    this.nuevoIngrediente = '';
    this.showCreateModal = true;
  }

  eliminar(id: string) {
    if (confirm('¿Eliminar producto?')) this.svc.deleteProducto(id);
  }

  cancelar() {
    this.editando = null;
    this.form = this.formVacio();
    this.formErrors = {};
    this.nuevoIngrediente = '';  // ← limpia el input también
  }

  formatPrice(precio: number): string {
    return 'Bs. ' + precio.toFixed(2);
  }

  startEditPrice(product: Producto): void {
    this.selectedProduct = product;
    this.newPrice = product.precio;
    this.editMode = true;
  }

  closeCreateModal(): void {
    if (this.isSavingProduct) return;
    this.showCreateModal = false;
    this.formErrors = {};
    this.nuevoIngrediente = '';  // ← limpia el input al cerrar
    this.resetNewProduct();
    this.cancelar();
  }

  openCreateModal(): void {
    this.formErrors = {};
    this.form = this.formVacio();
    this.editando = null;
    this.nuevoIngrediente = '';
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