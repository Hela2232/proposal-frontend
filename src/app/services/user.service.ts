import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  private apiUrl = 'http://localhost:5000/api/users';
  private platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {}

  // TOKEN
  private getHeaders() {
    const token = isPlatformBrowser(this.platformId)
      ? localStorage.getItem('token')
      : null;

    return token
      ? {
          headers: new HttpHeaders({
            Authorization: `Bearer ${token}`
          })
        }
      : {};
  }

  // AFFICHER USERS
  getUsers() {
    return this.http.get<any>(
      this.apiUrl,
      this.getHeaders()
    );
  }

  // AFFICHER USER BY ID
  getUserById(id: number) {
    return this.http.get<any>(
      `${this.apiUrl}/${id}`,
      this.getHeaders()
    );
  }

  // AJOUTER USER
  addUser(data: any) {
    return this.http.post<any>(
      this.apiUrl,
      data,
      this.getHeaders()
    );
  }

  // MODIFIER USER
  updateUser(id: number, data: any) {
    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      data,
      this.getHeaders()
    );
  }

  // SUPPRIMER USER
  deleteUser(id: number) {
    return this.http.delete<any>(
      `${this.apiUrl}/${id}`,
      this.getHeaders()
    );
  }

  // REGISTER CLIENT
  registerClient(data: any) {
    return this.http.post(
      `${this.apiUrl}/register/client`,
      data
    );
  }

  // REGISTER STUDENT
  registerStudent(data: any) {
    return this.http.post(
      `${this.apiUrl}/register/student`,
      data
    );
  }

  // LOGIN
  login(data: any) {
    return this.http.post(
      `${this.apiUrl}/login`,
      data
    );
  }

}