import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from './core/todo.model';
import { TodoStore } from './core/todo.store';
import { TodoFiltersComponent, Filters } from './components/todo-filters/todo-filters.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { TodoAddModalComponent } from './components/todo-add-modal/todo-add-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TodoFiltersComponent, TodoListComponent, TodoAddModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  // Tytuł aplikacji (opcjonalny)
  title = 'Zadanie — Junior Frontend Developer';

  // Stan UI (pokazanie/ukrycie modala dodawania)
  showAddModal = signal(false);

  // Stan filtrów (pola formularza)
  private filters = signal<Filters>({ name: '', date: '', status: '' });

  // Dzisiejsza data w ISO (YYYY-MM-DD)
  readonly todayISO = new Date().toISOString().slice(0, 10);

  constructor(private store: TodoStore) {}

  // === Liczniki (KPI) ===
  allCount = computed(() => this.store.todos().length);

  todayCount = computed(() =>
    this.store.todos().filter(t => t.date === this.todayISO).length
  );

  // Liczba zadań zakończonych
  doneCount = computed(() =>
    this.store.todos().filter(t => t.status === 'Zakończone').length
  );

  // Wyliczona lista pozycji po zastosowaniu filtrów
  items = computed<Todo[]>(() => {
    const { name, date, status } = this.filters();
    return this.store.todos().filter(t => {
      const okName = name ? t.name.toLowerCase().includes(name.toLowerCase().trim()) : true;
      const okDate = date ? t.date === date : true;
      const okStatus = status ? t.status === status : true; // status oczekuje wartości PL
      return okName && okDate && okStatus;
    });
  });

  // Zmiana filtrów
  onFiltersChanged(f: Filters) { this.filters.set(f); }

  // Modal: otwórz / zamknij
  openAdd() { this.showAddModal.set(true); }
  closeAdd() { this.showAddModal.set(false); }

  // Dodawanie zadania
  addTask(v: { name: string; date: string; status: string; description?: string }) {
    const todo: Todo = {
      id: this.store.nextId(),
      name: v.name.trim(),
      date: v.date,
      status: v.status as any,          // spodziewane: 'Zaplanowane' | 'W toku' | 'Zakończone' | 'Anulowane'
      description: v.description?.trim()
    };
    this.store.add(todo);
    this.closeAdd();
  }

  // Akcje na elemencie listy
  onToggleComplete(id: number) {
    const current = this.store.todos().find(t => t.id === id);
    if (!current) return;
    const updated: Todo = {
      ...current,
      // przełącz pomiędzy „Zakończone” i „Zaplanowane”
      status: current.status === 'Zakończone' ? 'Zaplanowane' : 'Zakończone'
    };
    this.store.upsert(updated);
  }

  onRemove(id: number) {
    this.store.remove(id);
  }
}
