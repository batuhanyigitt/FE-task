import { Pipe, PipeTransform } from '@angular/core';
import { Status } from '../core/todo.model';

@Pipe({ name: 'statusBadge', standalone: true })
export class StatusBadgePipe implements PipeTransform {
  transform(status: Status | string): string {
    switch (status) {
      // PL
      case 'Zakończone':  return 'bg-success';
      case 'W toku':      return 'bg-warning text-dark';
      case 'Anulowane':   return 'bg-danger';
      case 'Zaplanowane': return 'bg-secondary';

      // EN (fallback)
      case 'Completed':   return 'bg-success';
      case 'In Progress': return 'bg-warning text-dark';
      case 'Cancelled':   return 'bg-danger';
      case 'Planned':     return 'bg-secondary';

      default:            return 'bg-secondary';
    }
  }
}
