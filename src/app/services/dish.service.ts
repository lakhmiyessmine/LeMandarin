import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Dish } from '../models/dish.model';

@Injectable({ providedIn: 'root' })
export class DishService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/dishes';

  getAll(): Observable<Dish[]>            { return this.http.get<Dish[]>(this.apiUrl); }
  getById(id: number): Observable<Dish>   { return this.http.get<Dish>(`${this.apiUrl}/${id}`); }
  create(dish: Partial<Dish>)             { return this.http.post<Dish>(this.apiUrl, dish); }
  update(id: number, dish: Partial<Dish>) { return this.http.put<Dish>(`${this.apiUrl}/${id}`, dish); }
  delete(id: number)                      { return this.http.delete<void>(`${this.apiUrl}/${id}`); }

  getByCategory(categoryId: number): Observable<Dish[]> {
    return this.http.get<Dish[]>(`${this.apiUrl}?categoryId=${categoryId}`);
  }

  search(query: string): Observable<Dish[]> {
    return this.http.get<Dish[]>(`${this.apiUrl}/search?q=${encodeURIComponent(query)}`);
  }
}
