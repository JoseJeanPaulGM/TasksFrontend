import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

@Component({
  standalone: true,
  selector: 'app-login-page',
  imports: [CommonModule, FormsModule],
  template: `
  <div class="container py-5" style="max-width: 480px;">
    <div class="card shadow"><div class="card-body">
      <h5 class="mb-3">Iniciar sesión</h5>
      <form #f="ngForm" (ngSubmit)="submit(f)">
        <div class="mb-3">
          <label class="form-label">Usuario</label>
          <input class="form-control" name="username" [(ngModel)]="username" required placeholder="admin o user">
        </div>
        <div class="mb-3">
          <label class="form-label">Contraseña</label>
          <input type="password" class="form-control" name="password" [(ngModel)]="password" required>
        </div>
        <div class="d-flex justify-content-end">
          <button class="btn btn-primary" [disabled]="f.invalid">Entrar</button>
        </div>
      </form>
    </div></div>
  </div>`
})
export class LoginPageComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  username = '';           
  password = '';       

  submit(f: NgForm){
    if (f.invalid) return;
    this.auth.login({ username:this.username, password:this.password }).subscribe({
      next: resp => { this.auth.saveSession(resp); this.toast.show('success', `Bienvenido, ${resp.username}`); this.router.navigateByUrl('/tasks'); },
      error: err => this.toast.show('danger', err?.error?.message || 'Error de autenticación')
    });
  }
}
