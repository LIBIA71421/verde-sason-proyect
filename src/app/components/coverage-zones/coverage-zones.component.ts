import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CoverageZoneService } from '../../services/coverage-zone.service';
import { CoverageZone } from '../../models/coverage-zone.model';

@Component({
  selector: 'app-coverage-zones',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './coverage-zones.component.html',
  styleUrls: ['./coverage-zones.component.css']
})
export class CoverageZonesComponent implements OnInit, OnDestroy {

  zones: CoverageZone[] = [];
  form: FormGroup;
  editingId: string | null = null;
  saving = false;
  successMessage = '';
  errorMessage = '';
  private sub!: Subscription;

  constructor(
    private fb: FormBuilder,
    private coverageService: CoverageZoneService
  ) {
    this.form = this.fb.group({
      name:      ['', [Validators.required, Validators.minLength(2)]],
      centerLat: ['', [Validators.required]],
      centerLng: ['', [Validators.required]],
      radiusKm:  ['', [Validators.required, Validators.min(0.1)]],
      active:    [true]
    });
  }

  ngOnInit(): void {
    this.sub = this.coverageService.getZones().subscribe({
      next: zones => this.zones = zones,
      error: () => this.errorMessage = 'Error al cargar las zonas.'
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  async save(): Promise<void> {
    if (this.form.invalid) return;
    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const data: CoverageZone = {
      ...this.form.value,
      centerLat: parseFloat(this.form.value.centerLat),
      centerLng: parseFloat(this.form.value.centerLng),
      radiusKm:  parseFloat(this.form.value.radiusKm)
    };

    try {
      if (this.editingId) {
        await this.coverageService.updateZone(this.editingId, data);
        this.successMessage = 'Zona actualizada correctamente.';
      } else {
        await this.coverageService.addZone(data);
        this.successMessage = 'Zona agregada correctamente.';
      }
      this.resetForm();
    } catch {
      this.errorMessage = 'Error al guardar la zona. Intenta de nuevo.';
    } finally {
      this.saving = false;
    }
  }

  edit(zone: CoverageZone): void {
    this.editingId = zone.id!;
    this.form.patchValue(zone);
    this.successMessage = '';
    this.errorMessage = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async toggleActive(zone: CoverageZone): Promise<void> {
    try {
      await this.coverageService.updateZone(zone.id!, { active: !zone.active });
    } catch {
      this.errorMessage = 'Error al cambiar el estado de la zona.';
    }
  }

  async delete(zone: CoverageZone): Promise<void> {
    if (!confirm(`¿Eliminar la zona "${zone.name}"? Esta acción no se puede deshacer.`)) return;
    try {
      await this.coverageService.deleteZone(zone.id!);
    } catch {
      this.errorMessage = 'Error al eliminar la zona.';
    }
  }

  resetForm(): void {
    this.editingId = null;
    this.form.reset({ active: true });
  }
}

