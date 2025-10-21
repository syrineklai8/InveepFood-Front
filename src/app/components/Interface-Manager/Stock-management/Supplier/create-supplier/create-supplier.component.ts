// src/app/components/create-supplier/create-supplier.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { SupplierService, Supplier } from 'src/app/Core/supplier.service';
@Component({
  selector: 'app-create-supplier',
  templateUrl: './create-supplier.component.html',
  styleUrls: ['./create-supplier.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule
  ],
  standalone: true // Important pour les composants avec imports
})
export class CreateSupplierComponent {
  supplier: Supplier = {
    nameSupplier: '',
    numberSupplier: 0,
    email: '',
    productSupplied: '',
    address: ''
  };

  constructor(private supplierService: SupplierService) {}

  onSubmit() {
    this.supplierService.createSupplier(this.supplier).subscribe({
      next: (res) => {
        console.log('Supplier created:', res);
        alert('Supplier successfully created!');
        this.resetForm();
      },
      error: (err) => {
        console.error('Error creating supplier:', err);
        alert('Error creating supplier!');
      }
    });
  }

  resetForm() {
    this.supplier = {
      nameSupplier: '',
      numberSupplier: 0,
      email: '',
      productSupplied: '',
      address: ''
    };
  }
}