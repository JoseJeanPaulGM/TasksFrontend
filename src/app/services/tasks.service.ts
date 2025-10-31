import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Paged, Task, TaskCreateDto, TaskUpdateDto } from '../models';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private base = `${environment.apiUrl}/api/tasks`;
  constructor(private http: HttpClient) {}

  list(q: { page?:number; pageSize?:number; search?:string; status?:'all'|'pending'|'done'; sort?:string; dir?:'asc'|'desc'; userId?: number; }){
    let p = new HttpParams();
    Object.entries(q).forEach(([k,v]) => { if (v!==undefined && v!==null && v!=='') p=p.set(k,String(v)); });
    return this.http.get<Paged<Task>>(this.base, { params: p });
  }

  get(id:number){ return this.http.get<Task>(`${this.base}/${id}`); }
  create(b: TaskCreateDto){ return this.http.post<Task>(this.base, b); }    // UserId lo asigna el backend desde el token
  update(id:number, b: TaskUpdateDto){ return this.http.put<Task>(`${this.base}/${id}`, b); }
  toggle(id:number){ return this.http.patch<Task>(`${this.base}/${id}/toggle`, {}); }
  delete(id:number){ return this.http.delete<void>(`${this.base}/${id}`); } // Solo Admin
}
