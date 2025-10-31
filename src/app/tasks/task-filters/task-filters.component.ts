import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export type TaskStatus = 'all'|'pending'|'done';
export interface TaskQuery { search?: string; status?: TaskStatus; sort?: string; dir?: 'asc'|'desc'; }

@Component({
  standalone: true,
  selector: 'app-task-filters',
  imports: [CommonModule, FormsModule],
  template: `
  <div class="card mb-3"><div class="card-body">
    <div class="row g-2 align-items-end">
      <div class="col-md-3">
        <label class="form-label">Búsqueda</label>
        <input class="form-control" [(ngModel)]="model.search" placeholder="Título o descripción">
      </div>
      <div class="col-md-2">
        <label class="form-label">Estado</label>
        <select class="form-select" [(ngModel)]="model.status">
          <option value="all">Todos</option>
          <option value="pending">Pendientes</option>
          <option value="done">Completadas</option>
        </select>
      </div>
      <div class="col-md-2">
        <label class="form-label">Orden</label>
        <select class="form-select" [(ngModel)]="model.sort">
          <option value="createdAt">Fecha</option>
          <option value="title">Título</option>
          <option value="status">Estado</option>
        </select>
      </div>
      <div class="col-md-2">
        <label class="form-label">Dirección</label>
        <select class="form-select" [(ngModel)]="model.dir">
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
      <div class="col-md-3 text-end">
        <button class="btn btn-outline-secondary me-2" (click)="apply()">Filtrar</button>
        <button class="btn btn-outline-primary me-2" (click)="exportRequested.emit()"><i class="bi bi-download me-1"></i>CSV</button>
        <button class="btn btn-primary" (click)="createRequested.emit()"><i class="bi bi-plus-circle me-1"></i>Nueva tarea</button>
      </div>
    </div>
  </div></div>`
})
export class TaskFiltersComponent {
  @Input() model: TaskQuery = { search:'', status:'all', sort:'createdAt', dir:'desc' };
  @Output() filterChange = new EventEmitter<TaskQuery>();
  @Output() createRequested = new EventEmitter<void>();
  @Output() exportRequested = new EventEmitter<void>();
  apply(){ this.filterChange.emit({ ...this.model }); }
}
