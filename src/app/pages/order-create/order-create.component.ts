import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Dish } from '../../models/dish.model';
import { OrderItem } from '../../models/order.model';
import { DishService } from '../../services/dish.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-order-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-create.component.html',
  styleUrl: './order-create.component.css'
})
export class OrderCreateComponent implements OnInit {
  private dishService = inject(DishService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  dishes = signal<Dish[]>([]);
  items  = signal<OrderItem[]>([]);
  customerName = '';
  customerPhone = '';

  total = computed(() => this.orderService.computeTotal(this.items()));
  canSubmit = computed(() => this.customerName.trim().length > 0 && this.items().length > 0);

  ngOnInit() {
    this.dishService.getAll().subscribe(ds => this.dishes.set(ds.filter(d => d.available)));
  }

  addItem(d: Dish) {
    this.items.update(list => {
      const exist = list.find(i => i.dishId === d.id);
      if (exist) return list.map(i => i.dishId === d.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...list, { dishId: d.id, dish: d, quantity: 1, unitPrice: d.price }];
    });
  }

  updateQty(dishId: number, qty: number) {
    this.items.update(list => list.map(i => i.dishId === dishId ? { ...i, quantity: Math.max(1, qty) } : i));
  }

  removeItem(dishId: number) {
    this.items.update(list => list.filter(i => i.dishId !== dishId));
  }

  submit() {
    const order = {
      customerName: this.customerName.trim(),
      customerPhone: this.customerPhone.trim(),
      items: this.items().map(({ dish, ...rest }) => rest),
      total: this.total(),
      status: 'pending' as const,
    };
    this.orderService.create(order).subscribe(() => this.router.navigate(['/commandes']));
  }
}
