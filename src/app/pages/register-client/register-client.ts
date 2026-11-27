import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register-client',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register-client.html',
  styleUrl: './register-client.css',
})
export class RegisterClient {

  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  message = '';
  isLoading = false;

  constructor(private userService: UserService) {}

  register() {

    if (!this.name || !this.email || !this.password) {
      this.message = 'Please fill in all fields';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    this.message = '';

    const data = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.userService.registerClient(data).subscribe({

      next: (response: any) => {
        this.message = 'Registration successful!';
        this.isLoading = false;

        console.log(response);

        this.name = '';
        this.email = '';
        this.password = '';
        this.confirmPassword = '';
      },

      error: (error) => {
        this.message = error.error?.message || 'Registration failed';
        this.isLoading = false;

        console.log(error);
      }

    });

  }

}