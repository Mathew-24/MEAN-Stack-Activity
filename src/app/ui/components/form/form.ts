import { Component, OnInit, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../../api/services/data.service';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrls: ['./form.css']
})
export class FormComponent implements OnInit, OnChanges {
  @Output() itemAdded = new EventEmitter<any>();
  @Input() editingItem: any = null;

  form!: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private dataService: DataService
  ) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.form && changes['editingItem'] && this.editingItem) {
      this.form.patchValue(this.editingItem);
    } else if (this.form && (!this.editingItem || !changes['editingItem']?.previousValue)) {
      this.resetForm();
    }
  }

  initializeForm(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      address: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      alert('Please fill in all required fields correctly!');
      return;
    }

    this.isSubmitting = true;

    if (this.editingItem && this.editingItem._id) {
      // UPDATE
      this.dataService.updateItem(this.editingItem._id, this.form.value).subscribe({
        next: (response: any) => {
          alert('Item updated successfully!');
          this.itemAdded.emit(response);
          this.resetForm();
          this.isSubmitting = false;
        },
        error: (err: any) => {
          alert('Error updating item: ' + err.message);
          this.isSubmitting = false;
        }
      });
    } else {
      // CREATE
      this.dataService.createItem(this.form.value).subscribe({
        next: (response: any) => {
          alert('Item added successfully!');
          this.itemAdded.emit(response);
          this.resetForm();
          this.isSubmitting = false;
        },
        error: (err: any) => {
          alert('Error adding item: ' + err.message);
          this.isSubmitting = false;
        }
      });
    }
  }

  resetForm(): void {
    this.form.reset();
    this.editingItem = null;
  }
}