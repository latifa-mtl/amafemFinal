import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { User, AuthResponse, Role } from '../models/user.model';
import { environment } from '../../environments/environment';
import { jwtDecode } from 'jwt-decode';
import { StorageService } from './storage.service';

interface JwtPayload {
  exp: number;
  sub: string;
  id: number;
  role: Role;
  firstName?: string;
  lastName?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private storage: StorageService
  ) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const token = this.storage.getItem<string>('token');
    console.log('Loading from storage - Token:', !!token);
    
    if (token && typeof token === 'string') {
      try {
        const decodedToken = jwtDecode<JwtPayload>(token);
        console.log('Decoded token:', { exp: decodedToken.exp, role: decodedToken.role });
        
        if (decodedToken.exp * 1000 > Date.now()) {
          const user = this.createUserFromToken(decodedToken);
          this.currentUserSubject.next(user);
          console.log('User loaded from storage:', user);
        } else {
          console.log('Token expired');
          this.logout();
        }
      } catch (e) {
        console.error('Error decoding token:', e);
        this.logout();
      }
    }
  }

  private createUserFromToken(decodedToken: JwtPayload): User {
    return {
      id: decodedToken.id,
      username: decodedToken.sub,
      firstName: decodedToken.firstName || decodedToken.sub,
      lastName: decodedToken.lastName || '',
      role: decodedToken.role,
      createdAt: new Date().toISOString()
    };
  }

  login(username: string, password: string): Observable<AuthResponse> {
    console.log('Login attempt with:', { username });
    interface LoginResponse {
      message: string;
      token: string;
    }

    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(response => console.log('Raw server response:', response)),
        map(response => {
          if (!response?.token) {
            console.error('Missing token in response');
            throw new Error('Invalid server response');
          }

          try {
            const decodedToken = jwtDecode<JwtPayload>(response.token);
            console.log('Decoded token:', decodedToken);

            const user = this.createUserFromToken(decodedToken);
            this.storage.setItem('token', response.token);
            this.currentUserSubject.next(user);
            
            console.log('Login successful:', { user });
            return { token: response.token, user };
          } catch (e) {
            console.error('Error processing login response:', e);
            throw new Error('Invalid token format');
          }
        })
      );
  }

  logout(): void {
    console.log('Logging out user');
    this.storage.removeItem('token');
    this.storage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    const user = this.currentUserSubject.value;
    const isValid = !!token && !!user;
    console.log('isLoggedIn check:', { hasToken: !!token, hasUser: !!user, isValid });
    return isValid;
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    const isAdmin = user?.role === 'ADMIN';
    console.log('isAdmin check:', { userRole: user?.role, isAdmin });
    return isAdmin;
  }

  getToken(): string | null {
    const token = this.storage.getItem<string>('token');
    if (token) {
      try {
        const decodedToken = jwtDecode<JwtPayload>(token);
        if (decodedToken.exp * 1000 <= Date.now()) {
          console.log('Token expired during getToken check');
          this.logout();
          return null;
        }
        return token;
      } catch (e) {
        console.error('Error validating token:', e);
        this.logout();
        return null;
      }
    }
    return null;
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
