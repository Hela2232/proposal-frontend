
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { JobService } from '../services/job.service';
import { ProposalService } from '../services/proposal.service';
import { LoggerService } from '../services/logger.service';

import { Job } from '../models/job';
import { Proposal } from '../models/proposal';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  jobs: Job[] = [];
  proposals: Proposal[] = [];

  constructor(
    private jobService: JobService,
    private proposalService: ProposalService,
    private logger: LoggerService
  ) {}

  ngOnInit(): void {
    this.loadJobs();
    this.loadProposals();
  }

  loadJobs(): void {

    this.logger.info('Loading jobs...');

    this.jobService.getAll().subscribe({

      next: (data) => {
        this.jobs = data;
        this.logger.info('Jobs loaded successfully', data);
      },

      error: (error) => {
        this.logger.error('Failed to load jobs', error);
      }

    });

  }

  loadProposals(): void {

    this.logger.info('Loading proposals...');

    this.proposalService.getAll().subscribe({

      next: (data) => {
        this.proposals = data;
        this.logger.info('Proposals loaded successfully', data);
      },

      error: (error) => {
        this.logger.error('Failed to load proposals', error);
      }

    });

  }

}
