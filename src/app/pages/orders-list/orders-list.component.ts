import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Order } from '../../models/order.model';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './orders-list.component.html',
  styleUrl: './orders-list.component.css'
})
export class OrdersListComponent implements OnInit {
  private orderService = inject(OrderService);
  orders = signal<Order[]>([]);

  ngOnInit() { this.load(); }
  load() { this.orderService.getAll().subscribe(os => this.orders.set(os)); }

  remove(id: number) {
    if (!confirm('Supprimer ?')) return;
    this.orderService.delete(id).subscribe(() => this.load());
  }
}
