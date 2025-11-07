// Status w języku polskim
export type Status = 'Zaplanowane' | 'W toku' | 'Zakończone' | 'Anulowane';

export interface Todo {
  id: number;
  name: string;
  /** ISO rrrr-MM-dd (np. 2025-11-07) */
  date: string;
  status: Status;
  description?: string;
}
