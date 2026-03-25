export interface CoverageZone {
  id?: string;
  name: string;
  centerLat: number;
  centerLng: number;
  radiusKm: number;
  active: boolean;
  createdAt?: Date;
}

export interface AddressValidationResult {
  isInCoverage: boolean;
  nearestZone?: CoverageZone;
  distanceKm?: number;
  suggestedAddresses?: SuggestedAddress[];
  message: string;
}

export interface SuggestedAddress {
  address: string;
  lat: number;
  lng: number;
  distanceKm: number;
}

