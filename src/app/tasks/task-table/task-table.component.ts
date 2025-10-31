import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Task } from '../../models';

@Component({
  standalone: true,
  selector: 'app-task-table',
  imports: [CommonModule, DatePipe],
  template: `
  <div class="card mb-3"><div class="card-body">
    <div class="table-responsive">
      <table class="table table-hover align-middle">
        <thead class="table-light">
          <tr>
            <th style="width:60px;">Estado</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Creada</th>
            <th class="text-end">Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngIf="tasks.length===0">
            <td colspan="5" class="text-center text-muted py-4">Sin resultados</td>
          </tr>
          <tr *ngFor="let t of tasks">
            <td>
              <button class="btn btn-sm btn-outline-secondary rounded-circle" (click)="toggle.emit(t)" title="Alternar">
                <i class="bi" [ngClass]="t.isComplete ? 'bi-check-circle-fill text-success' : 'bi-circle text-secondary'"></i>
              </button>
            </td>
            <td class="fw-medium">{{t.title}}</td>
            <td class="text-muted small">{{t.description}}</td>
            <td class="text-nowrap small">{{ t.createdAt | date:'short' }}</td>
            <td class="text-end">
              <button class="btn btn-sm btn-warning me-1" (click)="edit.emit(t)"><i class="bi bi-pencil"></i></button>
              <button class="btn btn-sm btn-danger" (click)="del.emit(t)"><i class="bi bi-trash"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <ng-content select="[table-footer]"></ng-content>
  </div></div>`
})
export class TaskTableComponent {
  @Input() tasks: Task[] = [];
  @Output() edit = new EventEmitter<Task>();
  @Output() toggle = new EventEmitter<Task>();
  @Output() del = new EventEmitter<Task>();
}
