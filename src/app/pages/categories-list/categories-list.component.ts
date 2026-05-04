import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../models/category.model';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-categories-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categories-list.component.html',
  styleUrl: './categories-list.component.css'
})
export class CategoriesListComponent implements OnInit {
  private categoryService = inject(CategoryService);
  categories = signal<Category[]>([]);

  ngOnInit() { this.load(); }
  load() { this.categoryService.getAll().subscribe(cs => this.categories.set(cs)); }

  remove(id: number) {
    if (!confirm('Supprimer ?')) return;
    this.categoryService.delete(id).subscribe(() => this.load());
  }
}
