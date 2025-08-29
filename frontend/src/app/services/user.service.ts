import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) { }

  getUsers(): Observable<User[]> {
    console.log('Fetching users from:', this.apiUrl);
    return this.http.get<User[]>(this.apiUrl).pipe(
      tap(users => console.log('Users received:', users)),
      catchError(error => this.handleError(error))
    );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => this.handleError(error))
    );
  }

  createUser(user: User): Observable<User> {
    user.createdAt= new Date().toISOString();
    return this.http.post<User>("http://localhost:8080/auth/register", user).pipe(
      tap(newUser => console.log('User created:', newUser)),
      catchError(error => this.handleError(error))
    );
  }

  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user).pipe(
      tap(updatedUser => console.log('User updated:', updatedUser)),
      catchError(error => this.handleError(error))
    );
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => console.log('User deleted:', id)),
      catchError(error => this.handleError(error))
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('An error occurred:', error);
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
      console.error('Client-side error:', errorMessage);
    } else {
      // Backend error
      errorMessage = error.error?.message || `Backend returned code ${error.status}`;
      console.error(
        `Backend error: ${errorMessage}, ` +
        `body was: ${JSON.stringify(error.error)}`
      );
    }
    
    return throwError(() => new Error(errorMessage));
  }
}
