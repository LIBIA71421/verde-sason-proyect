import { Routes } from '@angular/router';
import { ProductosComponent } from './components/productos/productos.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: ProductosComponent },
  { path: 'products', component: ProductosComponent },
  { path: 'admin', component: ProductosComponent }, // reemplazar cuando tengas el componente
  { path: '**', redirectTo: 'home' }
];