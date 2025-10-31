import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { StatsDto } from '../models';

@Injectable({ providedIn: 'root' })
export class StatsService {
  private base = `${environment.apiUrl}/api/stats/tasks`;
  constructor(private http: HttpClient){}

  get(windowDays=7, userId?: number){
    let p = new HttpParams().set('windowDays', windowDays);
    if (userId) p = p.set('userId', userId);
    return this.http.get<StatsDto>(this.base, { params: p });
  }
}
