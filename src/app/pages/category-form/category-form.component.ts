import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators ,  NonNullableFormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.css'
})
export class CategoryFormComponent implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private categoryService = inject(CategoryService);

  id: number | null = null;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    description: ['']
  });

  ngOnInit() {
    const param = this.route.snapshot.paramMap.get('id');
    if (param) {
      this.id = +param;
      this.categoryService.getById(this.id).subscribe(c => this.form.patchValue(c));
    }
  }

  submit() {
    const value = this.form.value;
    const obs = this.id
      ? this.categoryService.update(this.id, value)
      : this.categoryService.create(value);
    obs.subscribe(() => this.router.navigate(['/categories']));
  }
}
