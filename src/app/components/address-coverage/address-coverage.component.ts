import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CoverageZoneService } from '../../services/coverage-zone.service';
import { AddressValidationResult } from '../../models/coverage-zone.model';

@Component({
  selector: 'app-address-coverage',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './address-coverage.component.html',
  styleUrls: ['./address-coverage.component.css']
})
export class AddressCoverageComponent {

  form: FormGroup;
  result: AddressValidationResult | null = null;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private coverageService: CoverageZoneService
  ) {
    this.form = this.fb.group({
      address: ['', Validators.required],
      lat: ['', [Validators.required]],
      lng: ['', [Validators.required]]
    });
  }

  async validate(): Promise<void> {
    if (this.form.invalid) return;

    this.loading = true;
    this.result = null;
    this.error = '';
    const start = Date.now();

    try {
      const { lat, lng } = this.form.value;
      this.result = await this.coverageService.validateAddress(
        parseFloat(lat),
        parseFloat(lng)
      );
      console.log(`Tiempo de respuesta: ${Date.now() - start}ms`);
    } catch (err: any) {
      this.error = err.message === 'TimeoutError'
        ? 'La validación tardó más de 2 segundos. Intenta de nuevo.'
        : 'Error al validar la dirección. Intenta nuevamente.';
    } finally {
      this.loading = false;
    }
  }

  useMyLocation(): void {
    if (!navigator.geolocation) {
      this.error = 'Geolocalización no disponible en tu navegador.';
      return;
    }
    this.error = '';
    navigator.geolocation.getCurrentPosition(
      pos => {
        this.form.patchValue({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          address: `Mi ubicación (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`
        });
      },
      () => {
        this.error = 'No se pudo obtener tu ubicación. Verifica los permisos del navegador.';
      }
    );
  }
}

