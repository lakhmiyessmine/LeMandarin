import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DishFormComponent } from '../../components/dish-form/dish-form.component';
import { Dish } from '../../models/dish.model';
import { DishService } from '../../services/dish.service';

@Component({
  selector: 'app-dish-add',
  standalone: true,
  imports: [DishFormComponent],
  templateUrl: './dish-add.component.html',
  styleUrl: './dish-add.component.css'
})
export class DishAddComponent {
  private dishService = inject(DishService);
  private router = inject(Router);

  onSave(dish: Partial<Dish>) {
    this.dishService.create(dish).subscribe(() => this.router.navigate(['/plats']));
  }
}
