export type ItemType = 'LOST' | 'FOUND';
export type ItemStatus = 'OPEN' | 'CLOSED';

export const ITEM_CATEGORIES = [
  'Electronics',
  'Books & Stationery',
  'ID Cards & Documents',
  'Keys & Wallets',
  'Clothing & Accessories',
  'Sports Equipment',
  'Other'
] as const;

export interface Item {
  id: number;
  title: string;
  description: string;
  type: ItemType;
  category: string;
  location: string;
  dateReported: string;
  status: ItemStatus;
  contactInfo?: string;
  reporterId: number;
  reporterName: string;
  createdAt?: string;
}

export interface CreateItemRequest {
  title: string;
  description: string;
  type: ItemType;
  category: string;
  location: string;
  dateReported: string;
  contactInfo?: string;
}

export interface UpdateItemRequest {
  title: string;
  description: string;
  type: ItemType;
  category: string;
  location: string;
  dateReported: string;
  contactInfo?: string;
}

export interface ItemFilterParams {
  search?: string;
  type?: ItemType | '';
  category?: string;
}
