// If you see a module not found error for '@angular/router', ensure you have installed '@angular/router' and its types.
import { Routes } from '@angular/router';

// Pages de Hela
import { DashboardComponent } from './dashboard/dashboard';
import { ProposalForm } from './student/proposal-form/proposal-form';
import { ProposalsComponent } from './client/proposals/proposals';
import { ProposalListComponent } from './proposals/proposal-list/proposal-list';
import { Jobs } from './client/jobs/jobs';
import { JobForm } from './client/job-form/job-form';
import { BrowseJobs } from './student/browse-jobs/browse-jobs';
import { JobDetails } from './student/job-details/job-details';

// Page de Zouhour
import { DiscoverGigs } from './student/discover-gigs/discover-gigs';

// Pages de Malek
import { RegisterClient } from './pages/register-client/register-client';
import { RegisterStudent } from './pages/register-student/register-student';
import { Login } from './pages/login/login';
import { ClientDashboard } from './pages/client-dashboard/client-dashboard';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { StudentDashboard } from './pages/student-dashboard/student-dashboard';
import { UserManagement } from './user-management/user-management';

export const routes: Routes = [

  // Page d'accueil
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Authentification - Malek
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

  // Dashboards - Malek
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
  },

  // Dashboard - Hela
  {
    path: 'dashboard',
    component: DashboardComponent
  },

  // Proposals - Hela
  {
    path: 'student/proposal',
    component: ProposalForm
  },
  {
    path: 'client/proposals',
    component: ProposalsComponent
  },
  {
    path: 'proposals',
    component: ProposalListComponent
  },

  // Jobs - Hela
  {
    path: 'client/jobs',
    component: Jobs
  },
  {
    path: 'client/jobs/new',
    component: JobForm
  },
  {
    path: 'client/jobs/edit/:id',
    component: JobForm
  },
  {
    path: 'student/jobs',
    component: BrowseJobs
  },
  {
    path: 'student/jobs/:id',
    component: JobDetails
  },

  // Job Discovery - Zouhour
  {
    path: 'discover',
    component: DiscoverGigs
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
