import { Component, OnInit, Output, EventEmitter, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../../api/services/data.service';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrls: ['./table.css']
})
export class TableComponent implements OnInit, OnChanges {
  @Output() editItem = new EventEmitter<any>();
  @Input() refreshTrigger: any;

  items: any[] = [];
  isLoading = false;

  constructor(private dataService: DataService) { }

  ngOnInit(): void {
    this.loadItems();
  }

  ngOnChanges(): void {
    if (this.refreshTrigger) {
      this.loadItems();
    }
  }

  loadItems(): void {
    this.isLoading = true;
    this.dataService.getItems().subscribe({
      next: (response) => {
        this.items = response;
        this.isLoading = false;
      },
      error: (err) => {
        alert('Error loading items: ' + err.message);
        this.isLoading = false;
      }
    });
  }

  onEdit(item: any): void {
    this.editItem.emit(item);
  }

  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this item?')) {
      this.dataService.deleteItem(id).subscribe({
        next: () => {
          alert('Item deleted successfully!');
          this.loadItems();
        },
        error: (err) => {
          alert('Error deleting item: ' + err.message);
        }
      });
    }
  }
}