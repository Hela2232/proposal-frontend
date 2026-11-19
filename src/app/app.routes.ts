
import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/dashboard')
        .then(m => m.DashboardComponent)
  },

  {
    path: 'student/proposal',
    loadComponent: () =>
      import('./student/proposal-form/proposal-form')
        .then(m => m.ProposalForm)
  },

  {
    path: 'client/proposals',
    loadComponent: () =>
      import('./client/proposals/proposals')
        .then(m => m.ProposalsComponent)
  },

  {
    path: 'proposals',
    loadComponent: () =>
      import('./proposals/proposal-list/proposal-list')
        .then(m => m.ProposalListComponent)
  },

  {
    path: 'client/jobs',
    loadComponent: () =>
      import('./client/jobs/jobs')
        .then(m => m.Jobs)
  },

  {
    path: 'client/jobs/new',
    loadComponent: () =>
      import('./client/job-form/job-form')
        .then(m => m.JobForm)
  },

  {
    path: 'client/jobs/edit/:id',
    loadComponent: () =>
      import('./client/job-form/job-form')
        .then(m => m.JobForm)
  },

  {
    path: 'student/jobs',
    loadComponent: () =>
      import('./student/browse-jobs/browse-jobs')
        .then(m => m.BrowseJobs)
  },

  {
    path: 'student/jobs/:id',
    loadComponent: () =>
      import('./student/job-details/job-details')
        .then(m => m.JobDetails)
  }

];
