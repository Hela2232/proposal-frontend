
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { JobService } from '../../services/job.service';
import { Job } from '../../models/job';

@Component({
  selector: 'app-job-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './job-details.html',
  styleUrl: './job-details.css'
})
export class JobDetails implements OnInit {

  job?: Job;

  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!id || isNaN(id)) {
      this.errorMessage = 'Invalid Job ID.';
      this.loading = false;
      return;
    }

    this.jobService.getById(id).subscribe({

      next: (data) => {
        this.job = data;
        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading job:', error);
        this.errorMessage = 'Unable to load job details.';
        this.loading = false;
      }

    });
  }
}
