import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  CreateItemRequest,
  Item,
  ItemFilterParams,
  UpdateItemRequest
} from '../models/item.model';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  constructor(private api: ApiService) {}

  /** Get all items with optional search, type, and category filters: GET /api/items */
  getItems(filters?: ItemFilterParams): Observable<Item[]> {
    return this.api.get<Item[]>('/items', {
      search: filters?.search,
      type: filters?.type,
      category: filters?.category
    });
  }

  /** Get single item details: GET /api/items/:id */
  getItemById(id: number): Observable<Item> {
    return this.api.get<Item>(`/items/${id}`);
  }

  /** Get items reported by the logged-in student: GET /api/items/my */
  getMyItems(): Observable<Item[]> {
    return this.api.get<Item[]>('/items/my');
  }

  /** Create a new lost or found item report: POST /api/items */
  createItem(payload: CreateItemRequest): Observable<Item> {
    return this.api.post<Item>('/items', payload);
  }

  /** Update an existing item report: PUT /api/items/:id */
  updateItem(id: number, payload: UpdateItemRequest): Observable<Item> {
    return this.api.put<Item>(`/items/${id}`, payload);
  }

  /** Close own item report: PATCH /api/items/:id/close */
  closeItem(id: number): Observable<Item> {
    return this.api.patch<Item>(`/items/${id}/close`);
  }

  /** Admin: Get all item reports: GET /api/admin/items */
  getAllItemsForAdmin(): Observable<Item[]> {
    return this.api.get<Item[]>('/admin/items');
  }
}
