/*import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proyecto-gestionTareas';
}
*/
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { SidebarComponent } from './shared/sidebard/sidebard.component';
import { ToastsComponent } from './shared/toast/toasts.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, SidebarComponent, ToastsComponent],
  template: `
    <app-navbar (logout)="onLogout()" (menuToggle)="toggleSidebar()"></app-navbar>
    <app-sidebar [open]="sidebarOpen()" (toggle)="toggleSidebar()"></app-sidebar>
    <router-outlet></router-outlet>
    <app-toasts></app-toasts>
  `
})
export class AppComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  sidebarOpen = signal(false);

  onLogout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }
}
