import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormComponent } from '../../components/form/form';
import { TableComponent } from '../../components/table/table';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormComponent, TableComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  @ViewChild(TableComponent) tableComponent!: TableComponent;

  refreshTrigger: any;
  editingItem: any = null;

  constructor() { }

  ngOnInit(): void {
  }

  onItemAdded(): void {
    this.refreshTrigger = new Date();
    this.editingItem = null;
  }

  onEditItem(item: any): void {
    this.editingItem = item;
    window.scrollTo(0, 0);
  }
}