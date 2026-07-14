/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
  image?: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "7:00 PM"
  guests: number;
  specialRequests?: string;
  status: "Confirmed" | "Pending" | "Cancelled";
  createdAt: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  name: string;
  phone: string;
  address: string;
  notes?: string;
  status: "Received" | "Preparing" | "Out for Delivery" | "Delivered";
  date: string;
}
