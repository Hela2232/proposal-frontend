import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProposalService } from '../../services/proposal.service';
import { Proposal } from '../../models/proposal';

@Component({
  selector: 'app-proposal-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proposal-list.html',
  styleUrl: './proposal-list.css'
})
export class ProposalListComponent implements OnInit {

  proposals: Proposal[] = [];

  constructor(private proposalService: ProposalService) {}

  ngOnInit(): void {
    this.loadProposals();
  }

  loadProposals(): void {
    this.proposalService.getAll().subscribe({
      next: (data) => {
        this.proposals = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  deleteProposal(id: number): void {

    if (!confirm('Supprimer cette proposal ?')) {
      return;
    }

    this.proposalService.delete(id).subscribe({
      next: () => {
        this.loadProposals();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}