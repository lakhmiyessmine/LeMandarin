import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-filter.component.html',
  styleUrl: './category-filter.component.css'
})
export class CategoryFilterComponent {
  @Input() categories: Category[] = [];
  @Output() categoryChange = new EventEmitter<number | null>();
  active = signal<number | null>(null);

  select(id: number | null) {
    this.active.set(id);
    this.categoryChange.emit(id);
  }
}
