import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

export interface TaskForm { title: string; description?: string; isComplete: boolean; }

@Component({
  standalone: true,
  selector: 'app-task-form-modal',
  imports: [CommonModule, FormsModule],
  template: `
  <div class="modal fade" [class.show]="open" [style.display]="open ? 'block' : 'none'" tabindex="-1">
    <div class="modal-dialog"><div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">{{ editing ? 'Editar tarea' : 'Nueva tarea' }}</h5>
        <button id="taskModalClose" class="btn-close" (click)="close.emit()"></button>
      </div>
      <div class="modal-body">
        <form #f="ngForm" (ngSubmit)="onSubmit(f)">
          <div class="mb-3">
            <label class="form-label">Título</label>
            <input class="form-control" [(ngModel)]="model.title" name="title" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Descripción</label>
            <textarea class="form-control" rows="3" [(ngModel)]="model.description" name="description"></textarea>
          </div>
          <div class="form-check mb-2">
            <input class="form-check-input" type="checkbox" [(ngModel)]="model.isComplete" name="isComplete" id="isComplete">
            <label class="form-check-label" for="isComplete">Completada</label>
          </div>
          <div class="text-end">
            <button class="btn btn-primary" [disabled]="f.invalid">Guardar</button>
          </div>
        </form>
      </div>
    </div></div>
  </div>`,
  styles: [`.modal { background: rgba(0,0,0,.3); }`]
})
export class TaskFormModalComponent {
  @Input() open = false;
  @Input() editing = false;
  @Input() model: TaskForm = { title:'', description:'', isComplete:false };

  @Output() save = new EventEmitter<TaskForm>();
  @Output() close = new EventEmitter<void>();

  onSubmit(f: NgForm){
    if (f.invalid) return;
    this.save.emit({ ...this.model });
  }
}
