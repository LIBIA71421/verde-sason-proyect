import { Injectable } from '@angular/core';
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
  Timestamp
} from 'firebase/firestore';
import { Observable } from 'rxjs';
import { CoverageZone, AddressValidationResult, SuggestedAddress } from '../models/coverage-zone.model';
import { environment } from '../../environments/environment';
import { initializeApp, getApps } from 'firebase/app';

const app = getApps().length ? getApps()[0] : initializeApp(environment.firebaseConfig);
const db = getFirestore(app);

const COLLECTION = 'coverageZones';
const RESPONSE_TIMEOUT_MS = 2000;

@Injectable({ providedIn: 'root' })
export class CoverageZoneService {

  // ── Obtener todas las zonas (stream) ──────────────────────────────────
  getZones(): Observable<CoverageZone[]> {
    return new Observable(observer => {
      const unsub = onSnapshot(collection(db, COLLECTION), snapshot => {
        const zones = snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as CoverageZone[];
        observer.next(zones);
      }, error => observer.error(error));
      return () => unsub();
    });
  }

  // ── Obtener zonas activas ─────────────────────────────────────────────
  async getActiveZones(): Promise<CoverageZone[]> {
    const q = query(collection(db, COLLECTION), where('active', '==', true));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(d => ({ id: d.id, ...d.data() })) as CoverageZone[];
  }

  // ── Admin: agregar zona ───────────────────────────────────────────────
  async addZone(zone: CoverageZone): Promise<void> {
    await addDoc(collection(db, COLLECTION), { ...zone, createdAt: Timestamp.now() });
  }

  // ── Admin: actualizar zona ────────────────────────────────────────────
  async updateZone(id: string, zone: Partial<CoverageZone>): Promise<void> {
    await updateDoc(doc(db, COLLECTION, id), zone as any);
  }

  // ── Admin: eliminar zona ──────────────────────────────────────────────
  async deleteZone(id: string): Promise<void> {
    await deleteDoc(doc(db, COLLECTION, id));
  }

  // ── Validar dirección (< 2 segundos) ─────────────────────────────────
  async validateAddress(lat: number, lng: number): Promise<AddressValidationResult> {
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('TimeoutError')), RESPONSE_TIMEOUT_MS)
    );

    const validationPromise = this._doValidation(lat, lng);

    return Promise.race([validationPromise, timeoutPromise]);
  }

  private async _doValidation(lat: number, lng: number): Promise<AddressValidationResult> {
    const zones = await this.getActiveZones();

    if (!zones.length) {
      return {
        isInCoverage: false,
        message: 'No hay zonas de cobertura configuradas.'
      };
    }

    // ¿Está dentro de alguna zona?
    const coveringZone = zones.find(zone =>
      this.getDistanceKm(lat, lng, zone.centerLat, zone.centerLng) <= zone.radiusKm
    );

    if (coveringZone) {
      return {
        isInCoverage: true,
        nearestZone: coveringZone,
        message: '¡Tu dirección está dentro de nuestra zona de cobertura!'
      };
    }

    // Fuera de cobertura: calcular la zona más cercana
    const zonesWithDistance = zones
      .map(zone => ({
        zone,
        distanceKm: this.getDistanceKm(lat, lng, zone.centerLat, zone.centerLng)
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);

    const nearest = zonesWithDistance[0];
    const suggestedAddresses = await this.getSuggestedAddressesNear(
      nearest.zone.centerLat,
      nearest.zone.centerLng,
      lat,
      lng
    );

    return {
      isInCoverage: false,
      nearestZone: nearest.zone,
      distanceKm: nearest.distanceKm,
      suggestedAddresses,
      message: `Tu dirección está fuera de nuestra zona de cobertura. La zona más cercana está a ${nearest.distanceKm.toFixed(1)} km.`
    };
  }

  // ── Fórmula Haversine ─────────────────────────────────────────────────
  getDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371;
    const dLat = this.toRad(lat2 - lat1);
    const dLng = this.toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  // ── Sugerencias via Nominatim (OpenStreetMap) ─────────────────────────
  private async getSuggestedAddressesNear(
    centerLat: number,
    centerLng: number,
    userLat: number,
    userLng: number
  ): Promise<SuggestedAddress[]> {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${centerLat}&lon=${centerLng}&format=json`;
      const response = await fetch(url, {
        headers: { 'Accept-Language': 'es' }
      });
      const data = await response.json();
      const distanceKm = this.getDistanceKm(userLat, userLng, centerLat, centerLng);
      return [{
        address: data.display_name ?? 'Dirección cercana con cobertura',
        lat: centerLat,
        lng: centerLng,
        distanceKm
      }];
    } catch {
      return [];
    }
  }
}

