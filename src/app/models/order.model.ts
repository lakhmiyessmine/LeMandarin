import { Dish } from './dish.model';

export interface OrderItem {
  dishId: number;
  dish?: Dish;
  quantity: number;
  unitPrice: number;
}

export interface Order {
  id?: number;
  customerName: string;
  customerPhone?: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  createdAt?: Date;
}
