import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DemandeAdhesion } from '../models/adhesion.model';

@Injectable({
  providedIn: 'root'
})
export class AdhesionService {
  private apiUrl = 'http://localhost:8080/adhesions'; 

  constructor(private http: HttpClient) { }

  getAllDemandes(): Observable<DemandeAdhesion[]> {
    return this.http.get<DemandeAdhesion[]>(this.apiUrl);
  }

  createDemande(demande: DemandeAdhesion): Observable<DemandeAdhesion> {
    return this.http.post<DemandeAdhesion>(this.apiUrl, demande);
  }

  deleteDemande(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
