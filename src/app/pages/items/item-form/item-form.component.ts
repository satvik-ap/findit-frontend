import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ITEM_CATEGORIES, ItemType } from '../../../models/item.model';
import { ItemService } from '../../../services/item.service';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './item-form.component.html',
  styleUrl: './item-form.component.scss'
})
export class ItemFormComponent implements OnInit {
  categories = ITEM_CATEGORIES;
  isEditMode = false;
  itemId: number | null = null;
  isLoading = false;
  isSubmitting = false;
  errorMessage = '';

  itemForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    itemType: ['Lost' as ItemType, [Validators.required]],
    category: ['', [Validators.required]],
    location: ['', [Validators.required]],
    date: [new Date().toISOString().substring(0, 10), [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private itemService: ItemService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.itemId = Number(idParam);
      this.loadItem(this.itemId);
    }
  }

  loadItem(id: number): void {
    this.isLoading = true;
    this.itemService.getItemById(id).subscribe({
      next: (item) => {
        this.itemForm.patchValue({
          title: item.title,
          itemType: item.itemType,
          category: item.category,
          date: item.date?.substring(0, 10),
          description: item.description
        });
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load item for editing.';
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.itemForm.invalid) {
      this.itemForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    const raw = this.itemForm.getRawValue();

    const payload = {
      title: raw.title!,
      itemType: raw.itemType as ItemType,
      category: raw.category!,
      date: raw.date!,
      description: raw.description!
    };

    const request$ =
      this.isEditMode && this.itemId
        ? this.itemService.updateItem(this.itemId, payload)
        : this.itemService.createItem(payload);

    request$.subscribe({
      next: (saved) => {
        this.router.navigate(['/items', saved.itemId]);
      },
      error: (err) => {
        this.errorMessage = err?.error?.error || err?.error?.message || 'Failed to save item report.';
        this.isSubmitting = false;
      }
    });
  }
}
