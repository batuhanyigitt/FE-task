import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormGroup,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'todo-add-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
<div class="modal fade show" tabindex="-1" role="dialog" aria-modal="true"
     style="display:block; background: rgba(0,0,0,.5)">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Dodaj nowe zadanie</h5>
        <button type="button" class="btn-close" aria-label="Zamknij" (click)="closed.emit()"></button>
      </div>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <div class="modal-body">
          <div class="mb-3">
            <label class="form-label">Nazwa <span class="text-danger">*</span></label>
            <input type="text" class="form-control" formControlName="name" placeholder="Nazwa zadania" />
            <div class="invalid-feedback d-block" *ngIf="form.controls['name'].touched && form.controls['name'].invalid">
              Nazwa jest wymagana (min. 2 znaki).
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Data <span class="text-danger">*</span></label>
            <input type="date" class="form-control" formControlName="date" [attr.min]="todayISO" />
            <div class="invalid-feedback d-block" *ngIf="form.controls['date'].touched && form.controls['date'].errors?.['required']">
              Data jest wymagana.
            </div>
            <div class="invalid-feedback d-block" *ngIf="form.controls['date'].touched && form.controls['date'].errors?.['pastDate']">
              Data nie może być z przeszłości.
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Status</label>
            <select class="form-select" formControlName="status">
              <option>Zaplanowane</option>
              <option>W toku</option>
              <option>Zakończone</option>
              <option>Anulowane</option>
            </select>
          </div>

          <div class="mb-2">
            <label class="form-label">Opis</label>
            <textarea class="form-control" rows="3" formControlName="description" placeholder="Opcjonalne szczegóły..."></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-outline-secondary" (click)="closed.emit()">Anuluj</button>
          <button type="submit" class="btn btn-primary" [disabled]="form.invalid">Zapisz zadanie</button>
        </div>
      </form>
    </div>
  </div>
</div>
  `,
  styles: [`
    :host { display: block; }
    .invalid-feedback { font-size: .875rem; }
  `]
})
export class TodoAddModalComponent {
  @Output() closed = new EventEmitter<void>();
  @Output() submitted = new EventEmitter<{ name: string; date: string; status: string; description?: string }>();

  form!: FormGroup;
  readonly todayISO: string;

  constructor(private fb: FormBuilder) {
    this.todayISO = new Date().toISOString().slice(0, 10);
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      date: ['', [Validators.required, this.notPastValidator]],
      status: ['Zaplanowane', Validators.required],
      description: ['']
    });
  }

  notPastValidator(control: AbstractControl): ValidationErrors | null {
    const v = control.value as string;
    if (!v) return null;
    const sel = new Date(v);
    const today = new Date(); today.setHours(0,0,0,0);
    return sel < today ? { pastDate: true } : null;
    // jeśli chcesz, możesz też zablokować „dzisiaj”: return sel <= today ? { pastDate: true } : null;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();

      // Ustaw fokus na pierwszym niepoprawnym polu
      const controls = this.form.controls as { [key: string]: AbstractControl };
      const firstInvalid = Object.keys(controls).find(k => controls[k].invalid);

      if (firstInvalid) {
        const el = document.querySelector(
          `[formControlName="\${firstInvalid}"]`
        ) as HTMLElement | null;
        el?.focus();
      }
      return;
    }

    this.submitted.emit(this.form.value as any);
  }
}
