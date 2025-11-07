import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from '../../core/todo.model';
import { TodoItemComponent } from '../todo-item/todo-item.component';

@Component({
  selector: 'todo-list',
  standalone: true,
  imports: [CommonModule, TodoItemComponent],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss'
})
// Lista zadań — komponent kontenerowy
export class TodoListComponent {
  @Input({ required: true }) items: Todo[] = [];

  // Zdarzenia do rodzica
  @Output() removed = new EventEmitter<number>();  // usuń element o id
  @Output() toggled = new EventEmitter<number>();  // przełącz status elementu o id

  // Który element jest rozwinięty (opis widoczny)
  openedId: number | null = null;

  // Otwórz/zamknij szczegóły konkretnego zadania
  onToggleOpen(id: number) {
    this.openedId = this.openedId === id ? null : id;
  }

  // Wydajny rendering listy (Angular trackBy): śledź po unikalnym id
  trackById = (_: number, t: Todo) => t.id; // zmniejsza liczbę prze-renderowań
}
