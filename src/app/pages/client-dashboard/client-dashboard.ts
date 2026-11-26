import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserManagement } from '../../user-management/user-management';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [UserManagement],
  templateUrl: './client-dashboard.html',
  styleUrl: './client-dashboard.css'
})
export class ClientDashboard {

  user = JSON.parse(localStorage.getItem('user') || '{}');

  activeSection = 'dashboard';

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

}