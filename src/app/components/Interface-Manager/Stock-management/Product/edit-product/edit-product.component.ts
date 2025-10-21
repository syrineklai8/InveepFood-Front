import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService, Product } from 'src/app/Core/product.service';
import { SupplierService, Supplier } from 'src/app/Core/supplier.service'; // ✅
import { RouterModule } from '@angular/router'; 
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatError } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [
    CommonModule, FormsModule, RouterModule,
    MatInputModule, MatFormFieldModule, MatSelectModule,
    MatIconModule, MatButtonModule, MatOptionModule,
    MatError, MatCardModule
  ],
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.scss']
})
export class EditProductComponent implements OnInit {
  product: Product = {
    nameProduct: '',
    currentQuantity: 0,
    unitOfMeasure: '',
    productCategory: 'FRUIT',
    expirationDate: new Date().toISOString().split('T')[0],
    supplierIds: [] ,
      isFinishedProduct: false,   // obligatoire
  sellingPrice: 0             // obligatoire
  };

  suppliers: Supplier[] = []; // ✅

  constructor(
    private productService: ProductService,
    private supplierService: SupplierService, // ✅
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Charger tous les fournisseurs
    this.supplierService.getAllSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;
      },
      error: (err) => {
        console.error('Error loading suppliers:', err);
      }
    });

    // Charger le produit à modifier
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getAllProducts().subscribe(products => {
        const foundProduct = products.find(p => p.idProduct === id);
        if (foundProduct) {
          this.product = { ...foundProduct };
        }
      });
    }
  }

  saveProduct(): void {
    if (this.product.idProduct) {
      this.productService.updateProduct(this.product.idProduct, this.product)
        .subscribe({
          next: () => {
            this.router.navigate(['/list-product']); 
          },
          error: (err) => {
            console.error(err);
            alert('Error updating product');
          }
        });
    }
  }

  cancel(): void {
    this.router.navigate(['/list-product']); 
  }
}
