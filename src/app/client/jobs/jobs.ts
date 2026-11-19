import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { JobService } from '../../services/job.service';
import { Job } from '../../models/job';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './jobs.html',
  styleUrl: './jobs.css'
})
export class Jobs implements OnInit {

  jobs: Job[] = [];

  loading = false;
  errorMessage = '';
  successMessage = '';

  // ID temporaire du client
  clientId = 1;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  // Charger les jobs du client
  loadJobs(): void {

    this.loading = true;
    this.errorMessage = '';

    this.jobService.getByClient(this.clientId).subscribe({

      next: (data) => {
        this.jobs = data;
        this.loading = false;
      },

      error: (error) => {
        console.error('Erreur loading jobs:', error);
        this.errorMessage = 'Impossible de charger les jobs.';
        this.loading = false;
      }

    });
  }

  // Supprimer un job
  deleteJob(id: number): void {

    if (!confirm('Are you sure you want to delete this job?')) {
      return;
    }

    this.jobService.delete(id).subscribe({

      next: () => {
        this.successMessage = 'Job deleted successfully!';
        this.loadJobs();
      },

      error: (error) => {
        console.error('Delete error:', error);
        this.errorMessage = 'Error deleting job.';
      }

    });
  }

  // Fermer un job
  closeJob(id: number): void {

    this.jobService.close(id).subscribe({

      next: () => {
        this.successMessage = 'Job closed successfully!';
        this.loadJobs();
      },

      error: (error) => {
        console.error('Close error:', error);
        this.errorMessage = 'Error closing job.';
      }

    });
  }

}