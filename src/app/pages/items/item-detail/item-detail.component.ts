import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Item } from '../../../models/item.model';
import { ItemService } from '../../../services/item.service';
import { ClaimService } from '../../../services/claim.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './item-detail.component.html',
  styleUrl: './item-detail.component.scss'
})
export class ItemDetailComponent implements OnInit {
  item: Item | null = null;
  isLoading = true;
  errorMessage = '';
  actionMessage = '';
  claimError = '';
  isSubmittingClaim = false;
  isClosing = false;

  claimForm = this.fb.group({
    description: ['', [Validators.required, Validators.minLength(10)]],
    proofDetails: ['']
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private itemService: ItemService,
    private claimService: ClaimService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const itemId = Number(idParam);
    if (!itemId) {
      this.errorMessage = 'Invalid item ID.';
      this.isLoading = false;
      return;
    }
    this.loadItem(itemId);
  }

  get isOwner(): boolean {
    const user = this.authService.currentUser;
    return !!user && !!this.item && user.userId === this.item.reporterId;
  }

  get canSubmitClaim(): boolean {
    return (
      this.authService.isStudent() &&
      !!this.item &&
      this.item.type === 'FOUND' &&
      this.item.status === 'OPEN' &&
      !this.isOwner
    );
  }

  loadItem(id: number): void {
    this.isLoading = true;
    this.itemService.getItemById(id).subscribe({
      next: (data) => {
        this.item = data;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load item details.';
        this.isLoading = false;
      }
    });
  }

  closeReport(): void {
    if (!this.item || this.isClosing) return;
    this.isClosing = true;
    this.actionMessage = '';

    this.itemService.closeItem(this.item.id).subscribe({
      next: (updated) => {
        this.item = updated;
        this.actionMessage = 'Item report has been closed.';
        this.isClosing = false;
      },
      error: () => {
        this.errorMessage = 'Failed to close the item report.';
        this.isClosing = false;
      }
    });
  }

  submitClaim(): void {
    if (!this.item || this.claimForm.invalid) {
      this.claimForm.markAllAsTouched();
      return;
    }

    this.isSubmittingClaim = true;
    this.claimError = '';
    this.actionMessage = '';

    const { description, proofDetails } = this.claimForm.getRawValue();
    this.claimService
      .submitClaim({
        itemId: this.item.id,
        description: description!,
        proofDetails: proofDetails || undefined
      })
      .subscribe({
        next: () => {
          this.actionMessage = 'Your claim has been submitted! Track its status in My Reports & Claims.';
          this.claimForm.reset();
          this.isSubmittingClaim = false;
        },
        error: (err) => {
          this.claimError = err?.error?.message || 'Could not submit claim. Please try again.';
          this.isSubmittingClaim = false;
        }
      });
  }
}
