import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proposal } from '../models/proposal';

@Injectable({
  providedIn: 'root'
})
export class ProposalService {

  private apiUrl = 'http://localhost:8081/api/proposals';

  constructor(private http: HttpClient) {}

  // Récupérer toutes les proposals
  getAll(): Observable<Proposal[]> {
    return this.http.get<Proposal[]>(this.apiUrl);
  }

  // Récupérer une proposal par ID
  getById(id: number): Observable<Proposal> {
    return this.http.get<Proposal>(`${this.apiUrl}/${id}`);
  }

  // Créer une proposal
  create(proposal: Proposal): Observable<Proposal> {
    return this.http.post<Proposal>(this.apiUrl, proposal);
  }

  // Modifier une proposal
  update(id: number, proposal: Proposal): Observable<Proposal> {
    return this.http.put<Proposal>(
      `${this.apiUrl}/${id}`,
      proposal
    );
  }

  // Supprimer une proposal
  delete(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  // Accepter
  accept(id: number): Observable<Proposal> {
    return this.http.put<Proposal>(
      `${this.apiUrl}/${id}/accept`,
      {}
    );
  }

  // Refuser
  reject(id: number): Observable<Proposal> {
    return this.http.put<Proposal>(
      `${this.apiUrl}/${id}/reject`,
      {}
    );
  }

  // Terminer
  complete(id: number): Observable<Proposal> {
    return this.http.put<Proposal>(
      `${this.apiUrl}/${id}/complete`,
      {}
    );
  }
}