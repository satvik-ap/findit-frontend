import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import { LoginRequest, LoginResponse, RegisterRequest, User } from '../models/user.model';

const TOKEN_KEY = 'findit_token';
const USER_KEY = 'findit_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.loadStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private api: ApiService, private router: Router) {}

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken() && !!this.currentUser;
  }

  isAdmin(): boolean {
    return this.isLoggedIn() && this.currentUser?.role?.toLowerCase() === 'admin';
  }

  isStudent(): boolean {
    return this.isLoggedIn() && this.currentUser?.role?.toLowerCase() === 'student';
  }

  /** Student registration: POST /api/auth/register (returns UserResponse, no JWT) */
  register(payload: RegisterRequest): Observable<User> {
    return this.api.post<User>('/auth/register', payload);
  }

  /** Login (Student or Admin): POST /api/auth/login */
  login(payload: LoginRequest): Observable<LoginResponse> {
    return this.api.post<LoginResponse>('/auth/login', payload).pipe(
      tap((response) => this.saveSession(response))
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  private saveSession(response: LoginResponse): void {
    const user: User = {
      userId: response.userId,
      name: response.name,
      email: response.email,
      role: response.role
    };
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  private loadStoredUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw || raw === 'undefined') return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}
