import { Ingredient } from './ingredient';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image: string;
  available: boolean;
  ingredients: Ingredient[];
  preparationTime: number; // en minutos
  calories?: number;
  rating?: number;
  reviews?: number;
  createdAt: Date;
  updatedAt: Date;
}

