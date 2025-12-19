
export enum UserRole {
  WAREHOUSE = 'WAREHOUSE',
  MANAGER = 'MANAGER',
  OWNER = 'OWNER'
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  minThreshold: number;
  price: number;
  location: string;
  lastCounted: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  predictedRunOut?: number; // Days
}

export interface BusinessProfile {
  industry: string;
  size: string;
  focus: string;
  workflow: string;
  onboardingComplete: boolean;
}

export interface Alert {
  id: string;
  type: 'info' | 'warning' | 'error';
  message: string;
  timestamp: string;
}

export interface ScanEvent {
  id: string;
  itemId: string;
  itemName: string;
  sku: string;
  timestamp: string;
  action: 'increment' | 'decrement' | 'check';
  quantityChange: number;
}
