import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dish } from '../../models/dish.model';

@Component({
  selector: 'app-dish-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dish-card.component.html',
  styleUrl: './dish-card.component.css'
})
export class DishCardComponent {
  @Input() dish!: Dish;
  @Output() add = new EventEmitter<Dish>();
  @Output() delete = new EventEmitter<number>();
}
