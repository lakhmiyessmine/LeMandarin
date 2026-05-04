import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Order, OrderItem } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/orders';

  getAll(): Observable<Order[]>          { return this.http.get<Order[]>(this.apiUrl); }
  getById(id: number): Observable<Order> { return this.http.get<Order>(`${this.apiUrl}/${id}`); }
  create(order: Partial<Order>)          { return this.http.post<Order>(this.apiUrl, order); }
  delete(id: number)                     { return this.http.delete<void>(`${this.apiUrl}/${id}`); }

  /** Calcul du total côté client */
  computeTotal(items: OrderItem[]): number {
    return items.reduce((sum, it) => sum + it.unitPrice * it.quantity, 0);
  }
}
