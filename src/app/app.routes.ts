import { Routes } from '@angular/router';

import { RegisterClient } from './pages/register-client/register-client';
import { RegisterStudent } from './pages/register-student/register-student';
import { Login } from './pages/login/login';
import { ClientDashboard } from './pages/client-dashboard/client-dashboard';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { StudentDashboard } from './pages/student-dashboard/student-dashboard';
import { UserManagement } from './user-management/user-management';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register-client',
    component: RegisterClient
  },

  {
    path: 'register-student',
    component: RegisterStudent
  },

  {
    path: 'client-dashboard',
    component: ClientDashboard
  },

  {
    path: 'admin-dashboard',
    component: AdminDashboard
  },

  {
    path: 'student-dashboard',
    component: StudentDashboard
  },

  {
    path: 'user-management',
    component: UserManagement
  }

];