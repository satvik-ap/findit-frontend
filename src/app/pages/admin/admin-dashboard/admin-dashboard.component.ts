import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Item } from '../../../models/item.model';
import { Claim } from '../../../models/claim.model';
import { ItemService } from '../../../services/item.service';
import { ClaimService } from '../../../services/claim.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  activeTab: 'claims' | 'items' = 'claims';
  items: Item[] = [];
  claims: Claim[] = [];
  isLoadingItems = true;
  isLoadingClaims = true;
  errorMessage = '';
  actionMessage = '';

  constructor(
    private itemService: ItemService,
    private claimService: ClaimService
  ) {}

  ngOnInit(): void {
    this.loadClaims();
    this.loadItems();
  }

  loadClaims(): void {
    this.isLoadingClaims = true;
    this.claimService.getAllClaimsForAdmin().subscribe({
      next: (data) => {
        this.claims = data;
        this.isLoadingClaims = false;
      },
      error: () => {
        this.errorMessage = 'Could not load submitted claims.';
        this.isLoadingClaims = false;
      }
    });
  }

  loadItems(): void {
    this.isLoadingItems = true;
    this.itemService.getAllItemsForAdmin().subscribe({
      next: (data) => {
        this.items = data;
        this.isLoadingItems = false;
      },
      error: () => {
        this.errorMessage = 'Could not load item reports.';
        this.isLoadingItems = false;
      }
    });
  }

  approveClaim(claim: Claim): void {
    this.actionMessage = '';
    this.errorMessage = '';
    this.claimService.approveClaim(claim.claimId).subscribe({
      next: (updated) => {
        claim.claimStatus = updated.claimStatus;
        this.actionMessage = `Claim #${claim.claimId} for "${claim.itemTitle}" has been approved.`;
        this.loadItems();
      },
      error: () => {
        this.errorMessage = 'Failed to approve claim.';
      }
    });
  }

  rejectClaim(claim: Claim): void {
    this.actionMessage = '';
    this.errorMessage = '';
    this.claimService.rejectClaim(claim.claimId).subscribe({
      next: (updated) => {
        claim.claimStatus = updated.claimStatus;
        this.actionMessage = `Claim #${claim.claimId} for "${claim.itemTitle}" has been rejected.`;
      },
      error: () => {
        this.errorMessage = 'Failed to reject claim.';
      }
    });
  }

  claimBadgeClass(status: Claim['claimStatus']): string {
    if (status === 'Approved') return 'badge-approved';
    if (status === 'Rejected') return 'badge-rejected';
    return 'badge-pending';
  }
}
