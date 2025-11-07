// src/app/components/todo-filters/todo-filters.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

export interface Filters {
  name: string;   // nazwa
  date: string;   // data (ISO yyyy-MM-dd)
  status: '' | 'Zaplanowane' | 'W toku' | 'Zakończone' | 'Anulowane';
}

@Component({
  selector: 'todo-filters',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-filters.component.html',
  styleUrl: './todo-filters.component.scss'
})
export class TodoFiltersComponent {
  @Output() changed = new EventEmitter<Filters>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {
    // Inicjalizacja formularza filtrów
    this.form = this.fb.group({
      name: [''],
      date: [''],
      status: ['' as Filters['status']]
    });

    // Emituj zmiany z lekkim opóźnieniem (debounce)
    this.form.valueChanges
      .pipe(debounceTime(120))
      .subscribe(v => this.changed.emit(v as Filters));
  }

  // Wyczyść wszystkie filtry
  clear() {
    this.form.reset({ name: '', date: '', status: '' as Filters['status'] });
  }
}
