// create-product.component.ts
import { Component } from '@angular/core';
import { Product, ProductService } from 'src/app/Core/product.service';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { SupplierService, Supplier } from 'src/app/Core/supplier.service'; 

@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.component.html',
  styleUrls: ['./create-product.component.scss'],
    standalone: true,

 imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatButtonModule
  ],})
export class CreateProductComponent {
  product: Product = {
    nameProduct: '',
    currentQuantity: 0,
    unitOfMeasure: 'UNIT',
    productCategory: 'FRUIT',
    expirationDate: new Date().toISOString().split('T')[0],
    supplierIds: [],
    isFinishedProduct: false, // Par défaut, ce n'est pas un produit fini 
    sellingPrice: 0 // Prix de vente par défaut
  };
 allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string = '';
  suppliers: Supplier[] = [];
  suppliersLoaded = false; // pour ne charger qu'une fois
  productCategories: string[] = ['FRUIT', 'VEGETABLES', 'MEAT', 'POULTRY', 'BAKERY', 'DRINKS'];

  constructor(
    private productService: ProductService,
    private supplierService: SupplierService
  ) {}

  ngOnInit() {
    this.supplierService.getAllSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
      },
      error: (err) => {
        console.error('Error loading suppliers:', err);
      }
    });
  }

  onSubmit() {
    this.productService.createProduct(this.product).subscribe({
      next: (res) => {
        alert('Product successfully created!');
        this.resetForm();
      },
      error: (err) => {
        alert('Error creating product!');
      }
    });
  }

  resetForm() {
    this.product = {
      nameProduct: '',
      currentQuantity: 0,
      unitOfMeasure: 'UNIT',
      productCategory: 'FRUIT',
      expirationDate: new Date().toISOString().split('T')[0],
      supplierIds: [],
       isFinishedProduct: false,
  sellingPrice: 0
    };
    this.suppliersLoaded = false;
  }
}
