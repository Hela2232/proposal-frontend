import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposalService } from '../../services/proposal.service';
import { Proposal } from '../../models/proposal';

@Component({
  selector: 'app-client-proposals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proposals.html',
  styleUrl: './proposals.css'
})
export class ProposalsComponent implements OnInit {

  proposals: Proposal[] = [];
  message = '';
  error = '';

  constructor(private proposalService: ProposalService) {}

  ngOnInit(): void {
    this.loadProposals();
  }

  loadProposals(): void {

    this.proposalService.getAll().subscribe({

      next: (data) => {
  console.log('PROPOSALS FROM BACKEND:', data);
  console.log('NUMBER OF PROPOSALS:', data.length);

  this.proposals = data;
},
      error: (err) => {
        console.error('GET PROPOSALS ERROR:', err);
        this.error = 'Impossible de charger les proposals.';
      }

    });
  }


  acceptProposal(id: number): void {

    this.proposalService.accept(id).subscribe({

      next: () => {
        this.message = 'Proposal acceptée avec succès.';
        this.loadProposals();
      },

      error: (err) => {
        console.error(err);
        this.error = 'Impossible d’accepter cette proposal.';
      }

    });
  }


  rejectProposal(id: number): void {

    this.proposalService.reject(id).subscribe({

      next: () => {
        this.message = 'Proposal rejetée.';
        this.loadProposals();
      },

      error: (err) => {
        console.error(err);
        this.error = 'Impossible de rejeter cette proposal.';
      }

    });
  }


  completeProposal(id: number): void {

    this.proposalService.complete(id).subscribe({

      next: () => {
        this.message = 'Proposal terminée avec succès.';
        this.loadProposals();
      },

      error: (err) => {
        console.error(err);
        this.error = 'Impossible de terminer cette proposal.';
      }

    });
  }


  deleteProposal(id: number): void {

    if (!confirm('Voulez-vous supprimer cette proposal ?')) {
      return;
    }

    this.proposalService.delete(id).subscribe({

      next: () => {
        this.message = 'Proposal supprimée.';
        this.loadProposals();
      },

      error: (err) => {
        console.error(err);
        this.error = 'Impossible de supprimer cette proposal.';
      }

    });
  }
}