import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Job } from '../models/job';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  private apiUrl = 'http://localhost:8081/api/jobs';

  constructor(private http: HttpClient) {}

  // Récupérer toutes les offres
  getAll(): Observable<Job[]> {
    return this.http.get<Job[]>(this.apiUrl);
  }

  // Récupérer les offres ouvertes
  getOpenJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.apiUrl}/open`);
  }

  // Récupérer une offre par ID
  getById(id: number): Observable<Job> {
    return this.http.get<Job>(`${this.apiUrl}/${id}`);
  }

  // Créer une offre
  create(job: Job): Observable<Job> {
    return this.http.post<Job>(this.apiUrl, job);
  }

  // Modifier une offre
  update(id: number, job: Job): Observable<Job> {
    return this.http.put<Job>(`${this.apiUrl}/${id}`, job);
  }

  // Supprimer une offre
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Récupérer les offres d'un client
  getByClient(clientId: number): Observable<Job[]> {
    return this.http.get<Job[]>(
      `${this.apiUrl}/client/${clientId}`
    );
  }

  // Filtrer par catégorie
  getByCategory(category: string): Observable<Job[]> {
    return this.http.get<Job[]>(
      `${this.apiUrl}/category/${category}`
    );
  }

  // Fermer une offre
  close(id: number): Observable<Job> {
    return this.http.put<Job>(
      `${this.apiUrl}/${id}/close`,
      {}
    );
  }
}