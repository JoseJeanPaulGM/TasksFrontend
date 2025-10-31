/*import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

}
*/

import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  template: `
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container-fluid">
      <!-- Botón hamburguesa -->
      <button class="btn btn-outline-light me-2" (click)="menuToggle.emit()" aria-label="Abrir menú">
        <i class="bi bi-list"></i>
      </button>

      <a class="navbar-brand" routerLink="/">Gestor de Tareas</a>

      <ul class="navbar-nav ms-auto align-items-center">
        <li class="nav-item me-3 text-white-50 small" *ngIf="auth.isLoggedIn()">
          {{auth.username()}} · {{auth.role()}}
        </li>
        <li class="nav-item">
          <a class="btn btn-outline-light btn-sm" *ngIf="!auth.isLoggedIn()" routerLink="/login">Iniciar sesión</a>
          <button class="btn btn-light btn-sm" *ngIf="auth.isLoggedIn()" (click)="logout.emit()">Cerrar sesión</button>
        </li>
      </ul>
    </div>
  </nav>
  `
})
export class NavbarComponent {
  auth = inject(AuthService);
  @Output() logout = new EventEmitter<void>();
  @Output() menuToggle = new EventEmitter<void>();
}
