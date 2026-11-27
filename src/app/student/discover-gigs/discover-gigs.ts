import { Component, inject, OnInit } from '@angular/core';
import { JobDiscoveryService } from '../../job-discovery.service';
import { Job, SortOption } from '../../marketplace.model';

@Component({
  selector: 'app-discover-gigs',
  standalone: true,
  templateUrl: './discover-gigs.html',
  styleUrl: './discover-gigs.css',
})
export class DiscoverGigs implements OnInit {
  readonly discovery = inject(JobDiscoveryService);

  ngOnInit(): void {
    this.discovery.fetchJobs().subscribe();
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.discovery.setSearch(value);
  }

  onSortChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as SortOption;
    this.discovery.setSort(value);
  }

  isSkillSelected(skill: string): boolean {
    return this.discovery.selectedSkills().includes(skill);
  }

  sortedBids(job: Job) {
    return [...(job.bids ?? [])].sort((a, b) => a.amount - b.amount);
  }
}
