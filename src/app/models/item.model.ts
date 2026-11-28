export type ItemType = 'Lost' | 'Found';
export type ItemStatus = 'Active' | 'Claimed';

export const ITEM_CATEGORIES = [
  'Electronics',
  'Books & Stationery',
  'ID Cards & Documents',
  'Keys & Wallets',
  'Clothing & Accessories',
  'Sports Equipment',
  'Other'
] as const;

/** Matches the backend ItemResponse DTO */
export interface Item {
  itemId: number;
  title: string;
  description: string;
  itemType: ItemType;
  category: string;
  date: string;         // backend field name: date
  status: ItemStatus;
  image?: string;
  userId: number;
  userName: string;
}

/** Matches the backend ItemRequest DTO */
export interface CreateItemRequest {
  title: string;
  description: string;
  itemType: ItemType;   // backend field name: itemType
  category: string;
  date: string;         // backend field name: date
}

/** Matches the backend ItemRequest DTO */
export interface UpdateItemRequest {
  title: string;
  description: string;
  itemType: ItemType;
  category: string;
  date: string;
}

export interface ItemFilterParams {
  search?: string;
  type?: string;
  category?: string;
}
