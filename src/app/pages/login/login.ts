import { Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  private platformId = inject(PLATFORM_ID);

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  onLogin() {

    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password';
      return;
    }

    this.isLoading = true;

    this.userService.login({
      email: this.email,
      password: this.password
    }).subscribe({

      next: (response: any) => {

        this.isLoading = false;

        if (isPlatformBrowser(this.platformId)) {
          if (response?.token) {
            localStorage.setItem('token', response.token);
          }
          if (response?.data) {
            localStorage.setItem('user', JSON.stringify(response.data));
          }
        }

        const role = response?.data?.role;

        if (role === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        }
        else if (role === 'client') {
          this.router.navigate(['/client-dashboard']);
        }
        else if (role === 'student') {
          this.router.navigate(['/student-dashboard']);
        }
        else {
          this.router.navigate(['/dashboard']);
        }

      },

      error: (error) => {

        this.isLoading = false;

        this.errorMessage =
          error.error?.message || 'Backend connection failed';

      }

    });
  }
}