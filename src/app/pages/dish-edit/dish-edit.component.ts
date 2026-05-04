import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DishFormComponent } from '../../components/dish-form/dish-form.component';
import { Dish } from '../../models/dish.model';
import { DishService } from '../../services/dish.service';

@Component({
  selector: 'app-dish-edit',
  standalone: true,
  imports: [CommonModule, DishFormComponent],
  templateUrl: './dish-edit.component.html',
  styleUrl: './dish-edit.component.css'
})
export class DishEditComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dishService = inject(DishService);

  dish = signal<Dish | null>(null);
  id!: number;

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.dishService.getById(this.id).subscribe(d => this.dish.set(d));
  }

  onSave(dish: Partial<Dish>) {
    this.dishService.update(this.id, dish).subscribe(() => this.router.navigate(['/plats']));
  }
}
