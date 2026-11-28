import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Item } from '../../../models/item.model';
import { Claim } from '../../../models/claim.model';
import { ItemService } from '../../../services/item.service';
import { ClaimService } from '../../../services/claim.service';

@Component({
  selector: 'app-my-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './my-dashboard.component.html',
  styleUrl: './my-dashboard.component.scss'
})
export class MyDashboardComponent implements OnInit {
  myItems: Item[] = [];
  myClaims: Claim[] = [];
  isLoadingItems = true;
  isLoadingClaims = true;
  errorMessage = '';
  actionMessage = '';

  constructor(
    private itemService: ItemService,
    private claimService: ClaimService
  ) {}

  ngOnInit(): void {
    this.loadMyItems();
    this.loadMyClaims();
  }

  loadMyItems(): void {
    this.isLoadingItems = true;
    this.itemService.getMyItems().subscribe({
      next: (items) => {
        this.myItems = items;
        this.isLoadingItems = false;
      },
      error: () => {
        this.errorMessage = 'Could not load your reports.';
        this.isLoadingItems = false;
      }
    });
  }

  loadMyClaims(): void {
    this.isLoadingClaims = true;
    this.claimService.getMyClaims().subscribe({
      next: (claims) => {
        this.myClaims = claims;
        this.isLoadingClaims = false;
      },
      error: () => {
        this.errorMessage = 'Could not load your claims.';
        this.isLoadingClaims = false;
      }
    });
  }

  closeReport(item: Item): void {
    this.actionMessage = '';
    this.itemService.closeItem(item.itemId).subscribe({
      next: () => {
        this.loadMyItems(); // Reload list after deletion
        this.actionMessage = `Report "${item.title}" has been closed.`;
      },
      error: () => {
        this.errorMessage = 'Failed to close the report.';
      }
    });
  }

  claimBadgeClass(status: Claim['claimStatus']): string {
    if (status === 'Approved') return 'badge-approved';
    if (status === 'Rejected') return 'badge-rejected';
    return 'badge-pending';
  }
}
