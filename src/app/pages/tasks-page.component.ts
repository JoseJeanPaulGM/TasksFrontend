import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Task, PaginationMeta, StatsDto, TaskCreateDto, TaskUpdateDto } from '../models';
import { TasksService } from '../services/tasks.service';
import { StatsService } from '../services/stats.service';
import { ToastService } from '../services/toast.service';
import { AuthService } from '../services/auth.service';

import { TaskFiltersComponent, TaskQuery } from '../tasks/task-filters/task-filters.component';
import { TaskTableComponent } from '../tasks/task-table/task-table.component';
import { PaginationComponent } from '../shared/pagination/pagination.component';
import { TaskFormModalComponent, TaskForm } from '../tasks/task-form-modal/task-form-modal.component';
import { StatsPanelComponent } from '../tasks/stats-panel/stats-panel.component';

@Component({
  standalone: true,
  selector: 'app-tasks-page',
  imports: [CommonModule, TaskFiltersComponent, TaskTableComponent, PaginationComponent, TaskFormModalComponent, StatsPanelComponent],
  template: `
  <div class="container py-3">
    <app-task-filters
      [model]="query()"
      (filterChange)="onFilter($event)"
      (createRequested)="openCreate()"
      (exportRequested)="exportCSV()"></app-task-filters>

    <app-task-table
      [tasks]="rows()"
      (edit)="openEdit($event)"
      (toggle)="toggle($event)"
      (del)="confirmDelete($event)">
      <div table-footer>
        <app-pagination [meta]="meta()" (pageChange)="onPageChange($event)"></app-pagination>
      </div>
    </app-task-table>

    <app-stats-panel *ngIf="stats()" [stats]="stats()!"></app-stats-panel>

    <app-task-form-modal
      [open]="modalOpen()"
      [editing]="!!editing()"
      [model]="form()"
      (save)="save($event)"
      (close)="closeModal()">
    </app-task-form-modal>
  </div>`
})
export class TasksPageComponent {
  private tasks = inject(TasksService);
  private statsSvc = inject(StatsService);
  private toast = inject(ToastService);
  private auth = inject(AuthService);
  private router = inject(Router);

  rows = signal<Task[]>([]);
  meta = signal<PaginationMeta>({ page:1, pageSize:5, totalCount:0, totalPages:1, hasNext:false, hasPrevious:false });
  query = signal<TaskQuery>({ search:'', status:'all', sort:'createdAt', dir:'desc' });

  modalOpen = signal(false);
  editing = signal<Task|null>(null);
  form = signal<TaskForm>({ title:'', description:'', isComplete:false });

  stats = signal<StatsDto|undefined>(undefined);

  ngOnInit(){
    if (!this.auth.isLoggedIn()) { this.toast.show('warning','Inicie sesión'); this.router.navigateByUrl('/login'); return; }
    this.load(true);
  }

  onFilter(q: TaskQuery){ this.query.set(q); this.load(true); }

  onPageChange(delta:number){
    const m=this.meta(); const next=m.page + delta;
    if ((delta<0 && !m.hasPrevious) || (delta>0 && !m.hasNext)) return;
    this.meta.update((v: PaginationMeta) => ({ ...v, page: next })); this.load();
  }

  openCreate(){ this.editing.set(null); this.form.set({ title:'', description:'', isComplete:false }); this.modalOpen.set(true); }
  openEdit(t: Task){ this.editing.set(t); this.form.set({ title:t.title, description:t.description??'', isComplete:t.isComplete }); this.modalOpen.set(true); }
  closeModal(){ this.modalOpen.set(false); }

  save(model: TaskForm){
    if (this.editing()){
      const dto: TaskUpdateDto = { ...model };
      this.tasks.update(this.editing()!.id, dto).subscribe({
        next: () => { this.toast.show('success','Tarea actualizada'); this.closeModal(); this.load(); },
        error: (e: any) => this.toast.show('danger', e?.error?.message || 'Error al actualizar')
      });
    } else {
      const dto: TaskCreateDto = { ...model };
      this.tasks.create(dto).subscribe({
        next: () => { this.toast.show('success','Tarea creada'); this.closeModal(); this.load(true); },
        error: (e: any) => this.toast.show('danger', e?.error?.message || 'Error al crear')
      });
    }
  }

  toggle(t: Task){
    this.tasks.toggle(t.id).subscribe({
      next: () => this.load(),
      error: () => this.toast.show('danger','No se pudo alternar')
    });
  }

  confirmDelete(t: Task){
    if (!confirm(`Eliminar "${t.title}"?`)) return;
    this.tasks.delete(t.id).subscribe({
      next: () => { this.toast.show('success','Tarea eliminada'); this.load(true); },
      error: (e: any) => this.toast.show('danger', e?.error?.message || 'No autorizado o error al eliminar')
    });
  }

  exportCSV(){
    const rows = this.rows().map((r: Task) => ({
      id: r.id, title: r.title, description: r.description ?? '',
      isComplete: r.isComplete ? 'Sí' : 'No',
      createdAt: r.createdAt, updatedAt: r.updatedAt, completedAt: r.completedAt ?? ''
    }));
    if (!rows.length){ this.toast.show('info','No hay datos para exportar'); return; }
    const headers = Object.keys(rows[0]);
    const esc = (v: any)=>{ const s=(v??'').toString().replace(/"/g,'""'); return /[,"\n]/.test(s)?`"${s}"`:s; };
    const lines = [headers.join(','), ...rows.map((r: any) => headers.map((h: string) => esc(r[h])).join(','))];
    const blob = new Blob([lines.join('\n')], { type:'text/csv;charset=utf-8;' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'tareas.csv'; a.click(); URL.revokeObjectURL(a.href);
    this.toast.show('info','CSV exportado');
  }

  private load(reset=false){
    const m=this.meta(); const q=this.query(); const page = reset?1:m.page;
    this.tasks.list({ page, pageSize:m.pageSize, search:q.search, status:q.status, sort:q.sort, dir:q.dir }).subscribe({
      next: (res: any) => { this.rows.set(res.data); this.meta.set(res.pagination); },
      error: (e: any) => this.toast.show('danger', e?.error?.message || 'Error al cargar')
    });

    this.statsSvc.get(7).subscribe({ next: (s: StatsDto) => this.stats.set(s) });
  }
}