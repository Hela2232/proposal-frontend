
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import { ProposalService } from '../../services/proposal.service';
import { Proposal } from '../../models/proposal';

@Component({
  selector: 'app-proposal-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './proposal-form.html',
  styleUrl: './proposal-form.css'
})
export class ProposalForm implements OnInit {

  title = '';
  description = '';
  amount = 0;

  studentId = 1;
  clientId = 1;
  jobId?: number;

  successMessage = '';
  errorMessage = '';

  isSubmitting = false;

  constructor(
    private proposalService: ProposalService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      const jobIdParam = params.get('jobId');
      const clientIdParam = params.get('clientId');

      if (jobIdParam && clientIdParam) {
        this.jobId = Number(jobIdParam);
        this.clientId = Number(clientIdParam);
      }

    });

  }

  submitProposal(): void {

    if (this.isSubmitting) {
      return;
    }

    this.successMessage = '';
    this.errorMessage = '';

    console.log('TITLE VALUE:', this.title);
    console.log('DESCRIPTION VALUE:', this.description);
    console.log('AMOUNT VALUE:', this.amount);

    if (!this.title.trim()) {
      this.errorMessage = 'Please enter the proposal title.';
      return;
    }

    if (!this.description.trim()) {
      this.errorMessage = 'Please enter the description.';
      return;
    }

    if (!this.amount || Number(this.amount) <= 0) {
      this.errorMessage = 'Please enter an amount greater than 0.';
      return;
    }

    const proposal: Proposal = {
      title: this.title.trim(),
      description: this.description.trim(),
      amount: Number(this.amount),
      studentId: Number(this.studentId),
      clientId: Number(this.clientId),
       jobId: Number(this.jobId),
      status: 'PENDING',
      ...(this.jobId ? { jobId: this.jobId } : {})
    };

    console.log('Proposal envoyée:', proposal);

    this.isSubmitting = true;

    this.proposalService.create(proposal).subscribe({

      next: (response) => {

        console.log('SUCCESS:', response);

        this.successMessage = 'Proposal created successfully!';

        this.title = '';
        this.description = '';
        this.amount = 0;

        this.isSubmitting = false;

      },

      error: (error) => {

        console.error('ERROR:', error);

        this.errorMessage = 'Error while creating the proposal.';

        this.isSubmitting = false;

      }

    });

  }

}
