import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;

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

        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.data));

        alert('Login successful!');

        const role = response.data.role;

        if (role === 'admin') {
          this.router.navigate(['/admin-dashboard']);
        } 
        else if (role === 'client') {
          this.router.navigate(['/client-dashboard']);
        } 
        else if (role === 'student') {
          this.router.navigate(['/student-dashboard']);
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