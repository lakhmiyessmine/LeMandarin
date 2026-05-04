import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css'
})
export class SearchBarComponent {
  query = signal('');
  @Output() searchChange = new EventEmitter<string>();

  onChange(v: string) {
    this.query.set(v);
    this.searchChange.emit(v.trim().toLowerCase());
  }
}
