import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="sidebar" [class.open]="open">
    <div class="sidebar-header d-flex justify-content-between align-items-center px-3 py-2 bg-primary text-white">
      <h5 class="m-0">Menú</h5>
      <button class="btn btn-sm btn-light" (click)="toggle.emit()">✕</button>
    </div>
    <ul class="list-unstyled p-2">
      <li><a routerLink="/tasks" class="nav-link"><i class="bi bi-list-task me-2"></i>Tareas</a></li>
      <!-- Si en el futuro separas estadísticas en página aparte:
      <li><a routerLink="/stats" class="nav-link"><i class="bi bi-bar-chart me-2"></i>Estadísticas</a></li> -->
      <li><a routerLink="/login" class="nav-link"><i class="bi bi-box-arrow-right me-2"></i>Salir</a></li>
    </ul>
  </div>
  <div class="backdrop" [class.show]="open" (click)="toggle.emit()"></div>
  `,
  styles: [`
    .sidebar {
      position: fixed; top: 0; left: -260px; width: 250px; height: 100%;
      background: #fff; box-shadow: 2px 0 8px rgba(0,0,0,.15);
      transition: all .3s ease; z-index: 1051; overflow-y: auto;
    }
    .sidebar.open { left: 0; }
    .sidebar-header { position: sticky; top: 0; }
    .nav-link { display: block; padding: .6rem 1rem; border-radius: .3rem; color: #333; text-decoration: none; }
    .nav-link:hover { background: #f1f1f1; }
    .backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,.2); opacity: 0; pointer-events: none; z-index: 1050;
      transition: opacity .3s ease;
    }
    .backdrop.show { opacity: 1; pointer-events: auto; }
  `]
})
export class SidebarComponent {
  @Input() open = false;
  @Output() toggle = new EventEmitter<void>();
}
