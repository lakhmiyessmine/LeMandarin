import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category } from '../../models/category.model';
import { Dish } from '../../models/dish.model';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-dish-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dish-form.component.html',
  styleUrl: './dish-form.component.css'
})
export class DishFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private categoryService = inject(CategoryService);

  @Input() initial?: Dish;
  @Input() submitLabel = 'Enregistrer';
  @Output() save = new EventEmitter<Partial<Dish>>();

  categories: Category[] = [];

  form = this.fb.group({
    name:        ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.maxLength(500)]],
    price:       [0, [Validators.required, Validators.min(0)]],
    image:       [''],
    categoryId:  [null as number | null, Validators.required],
    available:   [true],
  });

  ngOnInit() {
    this.categoryService.getAll().subscribe(cs => this.categories = cs);
    if (this.initial) this.form.patchValue(this.initial);
  }

  onSubmit() {
    if (this.form.valid) this.save.emit(this.form.value as Partial<Dish>);
  }
}
