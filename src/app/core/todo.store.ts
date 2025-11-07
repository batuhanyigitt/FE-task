import { Injectable, computed, effect, signal } from '@angular/core';
import { Todo } from './todo.model';

const STORAGE_KEY = 'todos_v1';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  // Sygnał przechowujący listę zadań (inicjalizacja z localStorage lub seed)
  private readonly _todos = signal<Todo[]>(this.readPersisted());

  // Wyprowadzenia obliczane (tylko do odczytu)
  readonly todos = computed(() => this._todos());
  readonly count = computed(() => this._todos().length);

  constructor() {
    // Persistencja do localStorage przy każdej zmianie listy
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this._todos()));
      } catch {}
    });
  }

  // Dodaj zadanie na początek listy
  add(todo: Todo) {
    this._todos.update(list => [todo, ...list]);
  }

  // Zaktualizuj istniejące lub wstaw nowe (po id)
  upsert(todo: Todo) {
    this._todos.update(list => {
      const idx = list.findIndex(t => t.id === todo.id);
      if (idx === -1) return [todo, ...list];
      const next = list.slice();
      next[idx] = todo;
      return next;
    });
  }

  // Usuń zadanie po id
  remove(id: number) {
    this._todos.update(list => list.filter(t => t.id !== id));
  }

  // Wygeneruj kolejne unikalne id
  nextId(): number {
    return (this._todos().reduce((m, t) => Math.max(m, t.id), 0) || 0) + 1;
  }

  // --- wewnętrzne ---

  // Odczyt stanu z localStorage (z bezpiecznym fallbackiem)
  private readPersisted(): Todo[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.seed();
      return JSON.parse(raw) as Todo[];
    } catch {
      return this.seed();
    }
  }

  // Dane startowe (Lehczone: nazwy, opisy i statusy)
  private seed(): Todo[] {
    const iso = (d: Date) => d.toISOString().slice(0, 10);
    const today = new Date();
    const d1 = iso(today);
    const d2 = iso(new Date(today.getTime() + 2 * 86400000));
    const d3 = iso(new Date(today.getTime() + 7 * 86400000));

    return [
      {
        id: 1,
        name: 'Spotkanie Frontend Guild',
        date: d1,
        status: 'Zaplanowane' as any, // jeśli Status został zaktualizowany do PL, usuń `as any`
        description: 'Cotygodniowa synchronizacja: dobre praktyki Angulara i code review.'
      },
      {
        id: 2,
        name: 'Wdrożenie v1.2.0',
        date: d2,
        status: 'W toku' as any,
        description: 'Wdrożenie blue/green; monitorowanie przez 2 godziny.'
      },
      {
        id: 3,
        name: 'Pisanie testów jednostkowych',
        date: d3,
        status: 'Zakończone' as any,
        description: 'Zwiększenie pokrycia testami dla store i komponentów.'
      },
    ];
  }
}
