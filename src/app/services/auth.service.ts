import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { LoginRequest, LoginResponse, Role } from '../models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'jwt_token';
  private userKey = 'username';
  private roleKey = 'role';
  
  token = signal<string|null>(localStorage.getItem(this.tokenKey));
  username = signal<string|null>(localStorage.getItem(this.userKey));
  _role = signal<Role|null>((localStorage.getItem(this.roleKey) as Role|null) ?? null);

  constructor(private http: HttpClient) {}

  login(body: LoginRequest){ 
    return this.http.post<LoginResponse>(`${environment.apiUrl}/api/auth/login`, body); 
  }

  saveSession(resp: LoginResponse){
    localStorage.setItem(this.tokenKey, resp.accessToken);
    localStorage.setItem(this.userKey, resp.username);
    localStorage.setItem(this.roleKey, resp.role);
    this.token.set(resp.accessToken); 
    this.username.set(resp.username); 
    this._role.set(resp.role);
  }

  logout(){ 
    localStorage.clear(); 
    this.token.set(null); 
    this.username.set(null); 
    this._role.set(null); 
  }
  
  isLoggedIn(){ 
    return !!this.token(); 
  }
  
  role(){ 
    return this._role(); 
  }
}