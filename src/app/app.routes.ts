import { Routes } from '@angular/router';
import { ProductosComponent } from './components/productos/productos.component';
import { AddressCoverageComponent } from './components/address-coverage/address-coverage.component';
import { CoverageZonesComponent } from './components/coverage-zones/coverage-zones.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: ProductosComponent },
  { path: 'products', component: ProductosComponent },
  { path: 'cobertura', component: AddressCoverageComponent },
  { path: 'admin', component: CoverageZonesComponent },
  { path: '**', redirectTo: 'home' }
];
