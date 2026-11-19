import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';

import { JobService } from '../../services/job.service';
import { Job } from '../../models/job';

@Component({
  selector: 'app-job-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './job-form.html',
  styleUrl: './job-form.css'
})
export class JobForm implements OnInit {

  isEditMode = false;
  jobId!: number;

  loading = false;
  errorMessage = '';
  successMessage = '';

  job: Job = {
    title: '',
    description: '',
    category: '',
    budget: 0,
    location: '',
    deadline: '',
    clientId: 1,
    status: 'OPEN'
  };

  constructor(
    private jobService: JobService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.jobId = Number(id);
      this.loadJob();
    }

  }

  // Charger le job à modifier
  loadJob(): void {

    this.loading = true;

    this.jobService.getById(this.jobId).subscribe({

      next: (data) => {
        this.job = data;
        this.loading = false;
      },

      error: (error) => {
        console.error('Load job error:', error);
        this.errorMessage = 'Unable to load job.';
        this.loading = false;
      }

    });

  }

  // Ajouter ou modifier un job
  submitJob(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.job.title.trim() ||
      !this.job.description.trim() ||
      !this.job.category ||
      !this.job.location.trim() ||
      this.job.budget <= 0 ||
      !this.job.deadline
    ) {
      this.errorMessage = 'Please fill in all fields correctly.';
      return;
    }

    this.loading = true;

    if (this.isEditMode) {

      this.jobService.update(this.jobId, this.job).subscribe({

        next: () => {
          this.loading = false;
          alert('Job updated successfully!');
          this.router.navigate(['/client/jobs']);
        },

        error: (error) => {
          console.error('Update error:', error);
          this.errorMessage = 'Error updating job.';
          this.loading = false;
        }

      });

    } else {

      this.job.status = 'OPEN';

      this.jobService.create(this.job).subscribe({

        next: () => {
          this.loading = false;
          alert('Job published successfully!');
          this.router.navigate(['/client/jobs']);
        },

        error: (error) => {
          console.error('Create error:', error);
          this.errorMessage = 'Error publishing job.';
          this.loading = false;
        }

      });

    }

  }

}