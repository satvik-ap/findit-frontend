import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ITEM_CATEGORIES, Item, ItemType } from '../../../models/item.model';
import { ItemService } from '../../../services/item.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './item-list.component.html',
  styleUrl: './item-list.component.scss'
})
export class ItemListComponent implements OnInit {
  items: Item[] = [];
  categories = ITEM_CATEGORIES;
  searchQuery = '';
  selectedType: ItemType | '' = '';
  selectedCategory = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    private itemService: ItemService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.itemService
      .getItems({
        search: this.searchQuery.trim(),
        type: this.selectedType,
        category: this.selectedCategory
      })
      .subscribe({
        next: (data) => {
          this.items = data;
          this.isLoading = false;
        },
        error: () => {
          this.errorMessage = 'Could not load items. Please check that the Spring Boot backend is running.';
          this.isLoading = false;
        }
      });
  }

  resetFilters(): void {
    this.searchQuery = '';
    this.selectedType = '';
    this.selectedCategory = '';
    this.loadItems();
  }
}
