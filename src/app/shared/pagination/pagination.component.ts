import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationMeta } from '../../models';

@Component({
  standalone: true,
  selector: 'app-pagination',
  imports: [CommonModule],
  template: `
  <div class="d-flex justify-content-between align-items-center">
    <div class="small text-muted">
      Página {{meta.page}} de {{meta.totalPages}} · {{meta.totalCount}} tareas
    </div>
    <div class="btn-group btn-group-sm">
      <button class="btn btn-outline-secondary" [disabled]="!meta.hasPrevious" (click)="prev()">«</button>
      <button class="btn btn-outline-secondary" [disabled]="!meta.hasNext" (click)="next()">»</button>
    </div>
  </div>`
})
export class PaginationComponent {
  @Input() meta!: PaginationMeta;
  @Output() pageChange = new EventEmitter<number>();
  prev(){ this.pageChange.emit(-1); }
  next(){ this.pageChange.emit(1); }
}
