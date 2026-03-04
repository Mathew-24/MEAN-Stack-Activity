import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private storageKey = 'items';

  constructor() {
    // Initialize with sample data if empty
    if (!localStorage.getItem(this.storageKey)) {
      const sampleData = [
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '555-1234',
          address: '123 Main St, City, State'
        },
        {
          _id: '2',
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '555-5678',
          address: '456 Oak Ave, Town, State'
        }
      ];
      localStorage.setItem(this.storageKey, JSON.stringify(sampleData));
    }
  }

  // CREATE - Add new item
  createItem(data: any): Observable<any> {
    try {
      const items = this.getItemsFromStorage();
      const newItem = {
        _id: new Date().getTime().toString(),
        ...data
      };
      items.push(newItem);
      localStorage.setItem(this.storageKey, JSON.stringify(items));
      return of(newItem);
    } catch (error: any) {
      return throwError(() => error);
    }
  }

  // READ - Get all items
  getItems(): Observable<any> {
    try {
      const items = this.getItemsFromStorage();
      return of(items);
    } catch (error: any) {
      return throwError(() => error);
    }
  }

  // READ - Get single item by ID
  getItemById(id: string): Observable<any> {
    try {
      const items = this.getItemsFromStorage();
      const item = items.find((item: any) => item._id === id);
      if (item) {
        return of(item);
      }
      return throwError(() => new Error('Item not found'));
    } catch (error: any) {
      return throwError(() => error);
    }
  }

  // UPDATE - Update item by ID
  updateItem(id: string, data: any): Observable<any> {
    try {
      const items = this.getItemsFromStorage();
      const index = items.findIndex((item: any) => item._id === id);
      if (index !== -1) {
        items[index] = { ...items[index], ...data };
        localStorage.setItem(this.storageKey, JSON.stringify(items));
        return of(items[index]);
      }
      return throwError(() => new Error('Item not found'));
    } catch (error: any) {
      return throwError(() => error);
    }
  }

  // DELETE - Delete item by ID
  deleteItem(id: string): Observable<any> {
    try {
      const items = this.getItemsFromStorage();
      const filteredItems = items.filter((item: any) => item._id !== id);
      if (filteredItems.length < items.length) {
        localStorage.setItem(this.storageKey, JSON.stringify(filteredItems));
        return of({ message: 'Item deleted successfully' });
      }
      return throwError(() => new Error('Item not found'));
    } catch (error: any) {
      return throwError(() => error);
    }
  }

  // Helper method to get items from localStorage
  private getItemsFromStorage(): any[] {
    const items = localStorage.getItem(this.storageKey);
    return items ? JSON.parse(items) : [];
  }
}