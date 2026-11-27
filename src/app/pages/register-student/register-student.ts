import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-register-student',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register-student.html',
  styleUrl: './register-student.css',
})
export class RegisterStudent {

  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  message = '';
  isLoading = false;

  constructor(private userService: UserService) {}

  registerStudent() {

    // CHECK EMPTY FIELDS
    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.message = 'Please fill in all fields!';
      return;
    }

    // CHECK PASSWORD
    if (this.password !== this.confirmPassword) {
      this.message = 'Passwords do not match!';
      return;
    }

    this.isLoading = true;
    this.message = '';

    const student = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    // SEND DATA TO BACKEND
    this.userService.registerStudent(student).subscribe({

      next: (response: any) => {

        this.message = 'Student account created successfully!';
        this.isLoading = false;

        this.name = '';
        this.email = '';
        this.password = '';
        this.confirmPassword = '';

      },

      error: (error: any) => {

        console.log('Registration Error:', error);

        this.message = error.error?.message || 'Registration failed!';

        this.isLoading = false;

      }

    });

  }

}