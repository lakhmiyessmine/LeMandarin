import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryFilterComponent } from '../../components/category-filter/category-filter.component';
import { DishCardComponent } from '../../components/dish-card/dish-card.component';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { Category } from '../../models/category.model';
import { Dish } from '../../models/dish.model';
import { CategoryService } from '../../services/category.service';
import { DishService } from '../../services/dish.service';

@Component({
  selector: 'app-dishes-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DishCardComponent, CategoryFilterComponent, SearchBarComponent],
  templateUrl: './dishes-list.component.html',
  styleUrl: './dishes-list.component.css'
})
export class DishesListComponent implements OnInit {
  private dishService = inject(DishService);
  private categoryService = inject(CategoryService);

  dishes = signal<Dish[]>([]);
  categories = signal<Category[]>([]);
  selectedCat = signal<number | null>(null);
  searchTerm = signal('');

  filtered = computed(() => {
    const term = this.searchTerm();
    const cat = this.selectedCat();
    return this.dishes().filter(d =>
      (cat === null || d.categoryId === cat) &&
      (!term || d.name.toLowerCase().includes(term))
    );
  });

  ngOnInit() {
    this.dishService.getAll().subscribe(ds => this.dishes.set(ds));
    this.categoryService.getAll().subscribe(cs => this.categories.set(cs));
  }

  onDelete(id: number) {
    if (!confirm('Supprimer ce plat ?')) return;
    this.dishService.delete(id).subscribe(() =>
      this.dishes.update(list => list.filter(d => d.id !== id))
    );
  }
}
