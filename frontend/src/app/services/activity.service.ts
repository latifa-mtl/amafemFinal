
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Activity } from '../models/activity.model';


@Injectable({ providedIn: 'root' })
export class ActivityService {
  private baseUrl = 'http://localhost:8080/activities';

  constructor(private http: HttpClient) { }


  // Récupérer toutes les activités
  getAllActivities(): Observable<Activity[]> {
    return this.http.get<Activity[]>(this.baseUrl);
  }

  // Récupérer une activité par ID
  getActivityById(id: number): Observable<Activity> {
    return this.http.get<Activity>(`${this.baseUrl}/${id}`);
  }

  // Créer une nouvelle activité avec FormData (pour gérer l'upload d'image)
  createActivity(formData: FormData): Observable<Activity> {
    return this.http.post<Activity>(this.baseUrl, formData);
  }

  // Mettre à jour une activité existante
  updateActivity(id: number, formData: FormData): Observable<Activity> {
  return this.http.put<Activity>(`${this.baseUrl}/${id}`, formData);
}

  // Supprimer une activité
  deleteActivity(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Récupérer l'image d'une activité
  // getActivityImage(id: number): Observable<Blob> {
  //   return this.http.get(`${this.baseUrl}/${id}/image`, { 
  //     responseType: 'blob' 
  //   });
  // }

  // Méthode utilitaire pour créer une URL d'image
  // getImageUrl(id: number): string {
  //   return `${this.baseUrl}/${id}/image`;
  // }

  getAllDistinctTopics():Observable<string[]>{
    return this.http.get<string[]>(`${this.baseUrl}/topics`);
  }
}