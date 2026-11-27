import { Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UserManagement } from '../../user-management/user-management';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [UserManagement, RouterLink],
  templateUrl: './client-dashboard.html',
  styleUrl: './client-dashboard.css'
})
export class ClientDashboard {

  private platformId = inject(PLATFORM_ID);
  user = this.loadUser();

  activeSection = 'dashboard';

  constructor(private router: Router) {}

  private loadUser(): { name?: string; email?: string; role?: string } {
    if (!isPlatformBrowser(this.platformId)) {
      return {};
    }
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    this.router.navigate(['/login']);
  }

}