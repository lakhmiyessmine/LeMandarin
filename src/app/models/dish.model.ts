import { Category } from './category.model';

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  available: boolean;
  categoryId: number;     // rattachement à une catégorie
  category?: Category;    // pour l'affichage
}
