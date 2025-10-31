import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-toasts',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index:1080;">
    <div *ngFor="let t of toast.toasts()" class="toast align-items-center text-bg-{{t.type}} show mb-2 shadow">
      <div class="d-flex">
        <div class="toast-body">{{t.msg}}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" (click)="toast.close(t.id)"></button>
      </div>
    </div>
  </div>`
})
export class ToastsComponent {
  toast = inject(ToastService);
}
