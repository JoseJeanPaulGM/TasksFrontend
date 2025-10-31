import { Injectable, signal } from '@angular/core';
export interface Toast { id: string; type: 'success'|'danger'|'warning'|'info'|'secondary'; msg: string; }

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts = signal<Toast[]>([]);
  show(type:Toast['type'], msg:string, ms=3500){
    const id=Math.random().toString(36).slice(2);
    this.toasts.update(xs=>[...xs,{id,type,msg}]);
    setTimeout(()=>this.close(id),ms);
  }
  close(id:string){ this.toasts.update(xs=>xs.filter(t=>t.id!==id)); }
}
