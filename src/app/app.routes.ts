/*import { Routes } from '@angular/router';

export const routes: Routes = [];
*/

import { Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login-page.component';
import { TasksPageComponent } from './pages/tasks-page.component';
import { authGuard } from './guards/auth.guard';



export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  { path: 'login', component: LoginPageComponent },
  { path: 'tasks', component: TasksPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'tasks' }
];
