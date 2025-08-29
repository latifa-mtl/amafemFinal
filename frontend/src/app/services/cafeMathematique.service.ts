import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CafeMathematique } from '../models/cafeMathematique.model';

@Injectable({
  providedIn: 'root'
})
export class CafeMathematiqueService {
  private apiUrl = 'http://localhost:8080/cafes-mathematiques';  // Adapter le port si besoin

  constructor(private http: HttpClient) { }

  getAll(): Observable<CafeMathematique[]> {
    return this.http.get<CafeMathematique[]>(this.apiUrl);
  }

  getById(id: number): Observable<CafeMathematique> {
    return this.http.get<CafeMathematique>(`${this.apiUrl}/${id}`);
  }



  saveFormData(formData: FormData): Observable<CafeMathematique> {
    return this.http.post<CafeMathematique>(this.apiUrl, formData);
  }

  updateFormData(id: number, formData: FormData): Observable<CafeMathematique> {
    return this.http.put<CafeMathematique>(`${this.apiUrl}/${id}`, formData);
  }

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/categories`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
