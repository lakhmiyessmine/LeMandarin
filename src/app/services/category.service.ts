import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/categories';

  getAll(): Observable<Category[]>           { return this.http.get<Category[]>(this.apiUrl); }
  getById(id: number): Observable<Category>  { return this.http.get<Category>(`${this.apiUrl}/${id}`); }
  create(c: Partial<Category>)               { return this.http.post<Category>(this.apiUrl, c); }
  update(id: number, c: Partial<Category>)   { return this.http.put<Category>(`${this.apiUrl}/${id}`, c); }
  delete(id: number)                         { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}
