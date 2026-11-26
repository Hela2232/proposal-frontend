import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement implements OnInit {

  users: any[] = [];

  name = '';
  email = '';
  password = '';
  role = 'student';

  selectedId: number | null = null;

  message = '';
  isLoading = false;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.getUsers();
  }

  // AFFICHER USERS
  getUsers() {

    this.isLoading = true;

    this.userService.getUsers().subscribe({

      next: (response: any) => {

        this.users = Array.isArray(response)
          ? response
          : response.data || response.users || [];

        this.isLoading = false;

      },

      error: (error) => {

        console.log(error);
        this.message = 'Error loading users';
        this.isLoading = false;

      }

    });

  }

  // AJOUTER USER
  addUser() {

    if (!this.name || !this.email || !this.password) {
      this.message = 'Please fill in all fields';
      return;
    }

    const user = {
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    };

    this.userService.addUser(user).subscribe({

      next: () => {

        this.message = 'User added successfully!';

        this.resetForm();
        this.getUsers();

      },

      error: (error) => {

        console.log(error);
        this.message = error.error?.message || 'Error adding user';

      }

    });

  }

  // MODIFIER USER
  editUser(user: any) {

    this.selectedId = user.id;

    this.name = user.name;
    this.email = user.email;
    this.role = user.role;

    this.password = '';

  }

  updateUser() {

    if (this.selectedId === null) {
      return;
    }

    const user: any = {
      name: this.name,
      email: this.email,
      role: this.role
    };

    if (this.password) {
      user.password = this.password;
    }

    this.userService.updateUser(this.selectedId, user).subscribe({

      next: () => {

        this.message = 'User updated successfully!';

        this.resetForm();
        this.getUsers();

      },

      error: (error) => {

        console.log(error);
        this.message = error.error?.message || 'Error updating user';

      }

    });

  }

  // SUPPRIMER USER
  deleteUser(id: number) {

    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.userService.deleteUser(id).subscribe({

      next: () => {

        this.message = 'User deleted successfully!';
        this.getUsers();

      },

      error: (error) => {

        console.log(error);
        this.message = error.error?.message || 'Error deleting user';

      }

    });

  }

  // ANNULER MODIFICATION
  resetForm() {

    this.name = '';
    this.email = '';
    this.password = '';
    this.role = 'student';
    this.selectedId = null;

  }

}