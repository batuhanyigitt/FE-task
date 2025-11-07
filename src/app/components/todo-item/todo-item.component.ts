import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePipe, NgClass } from '@angular/common';
import { Todo } from '../../core/todo.model';

@Component({
  selector: 'todo-item',
  standalone: true,
  // ℹ️ StatusBadgePipe usunięty: już nie jest używany
  imports: [CommonModule, DatePipe, NgClass],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss'
})
export class TodoItemComponent {
  @Input() task!: Todo;
  @Input() opened = false;

  @Output() toggleOpen = new EventEmitter<void>();
  @Output() toggleComplete = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();
}
