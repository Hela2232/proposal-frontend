import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { JobService } from '../../services/job.service';
import { Job } from '../../models/job';

@Component({
  selector: 'app-browse-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './browse-jobs.html',
  styleUrl: './browse-jobs.css'
})
export class BrowseJobs implements OnInit {

  jobs: Job[] = [];
  filteredJobs: Job[] = [];

  searchTerm = '';
  selectedCategory = '';

  loading = false;
  errorMessage = '';

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  // Charger les jobs disponibles
  loadJobs(): void {

    this.loading = true;
    this.errorMessage = '';

    this.jobService.getAll().subscribe({

      next: (data) => {

        // Afficher seulement les jobs ouvertes
        this.jobs = data.filter(
          job => job.status === 'OPEN'
        );

        this.filteredJobs = [...this.jobs];

        this.loading = false;

      },

      error: (error) => {

        console.error('Error loading jobs:', error);

        this.errorMessage =
          'Unable to load jobs. Please try again.';

        this.loading = false;

      }

    });

  }

  // Search et Filter
  filterJobs(): void {

    this.filteredJobs = this.jobs.filter(job => {

      const matchesSearch =
        job.title.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        ) ||
        job.description.toLowerCase().includes(
          this.searchTerm.toLowerCase()
        );

      const matchesCategory =
        !this.selectedCategory ||
        job.category === this.selectedCategory;

      return matchesSearch && matchesCategory;

    });

  }

  // Réinitialiser les filtres
  resetFilters(): void {

    this.searchTerm = '';
    this.selectedCategory = '';

    this.filteredJobs = [...this.jobs];

  }

}