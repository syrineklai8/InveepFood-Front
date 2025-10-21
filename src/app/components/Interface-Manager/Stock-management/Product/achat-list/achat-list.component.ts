import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from 'src/app/Core/product.service';
import { SupplierService, Supplier } from 'src/app/Core/supplier.service';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { PurchaseHistoryDialogComponent } from '../purchase-history-dialog/purchase-history-dialog.component';

import { MatPaginatorModule } from '@angular/material/paginator';
import { Router } from '@angular/router';


@Component({
  selector: 'app-achat-list',
  standalone: true,
  imports: [CommonModule, FormsModule,
    MatCardModule, MatTableModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule,
    MatPaginatorModule, PurchaseHistoryDialogComponent
    
  ],
  templateUrl: './achat-list.component.html',
  styleUrls: ['./achat-list.component.scss']
})
export class AchatListComponent implements OnInit {
  productsByCategory: { [key: string]: Product[] } = {};
  expandedProductId: string | null = null;
  suppliers: Supplier[] = [];

  // Champs du mini-formulaire
  quantityToAdd: number = 0;
  purchasePrice: number = 0;
  selectedSupplierId: string = '';

  constructor(
    private productService: ProductService,
    private supplierService: SupplierService,
      private dialog: MatDialog,
    private router: Router

  ) {}

  ngOnInit() {
    this.loadProducts();
    this.loadSuppliers();
  }

  loadProducts() {
    this.productService.getAllProducts().subscribe(products => {
      this.productsByCategory = this.groupByCategory(products);
    });
  }

  loadSuppliers() {
    this.supplierService.getAllSuppliers().subscribe(data => {
      this.suppliers = data;
    });
  }

  groupByCategory(products: Product[]): { [key: string]: Product[] } {
    return products.reduce((groups, product) => {
      (groups[product.productCategory] = groups[product.productCategory] || []).push(product);
      return groups;
    }, {} as { [key: string]: Product[] });
  }

  toggleForm(productId: string) {
    this.expandedProductId = this.expandedProductId === productId ? null : productId;
    this.quantityToAdd = 0;
    this.purchasePrice = 0;
    this.selectedSupplierId = '';
  }

  confirmAddQuantity(product: Product) {
    if (this.quantityToAdd > 0 && this.purchasePrice > 0 && this.selectedSupplierId) {
      this.productService.addQuantity(
        product.idProduct!,
        this.quantityToAdd,
        this.purchasePrice,
        this.selectedSupplierId
      ).subscribe(() => {
        this.loadProducts();
        this.expandedProductId = null; // refermer le formulaire
      });
    } else {
      alert("Veuillez remplir tous les champs.");
    }
  }
  displayedColumns: string[] = ['nameProduct', 'currentQuantity', 'unitOfMeasure', 'expirationDate', 'suppliers', 'actions'];
// Ajoute cette méthode dans AchatListComponent
getSupplierNames(supplierIds: string[]): string {
  if (!supplierIds || supplierIds.length === 0) return '';
  return supplierIds
    .map(id => this.suppliers.find(s => s.idSupplier === id)?.nameSupplier)
    .filter(name => !!name) // retirer les valeurs null ou undefined
    .join(', ');
}
openPurchaseHistory(product: Product) {
  this.dialog.open(PurchaseHistoryDialogComponent, {
    width: '600px',
    data: {
      purchaseHistory: product.purchaseHistory || [],
      suppliers: this.suppliers
    }
  });
}

goToCreateSupplier() {
  this.router.navigate(['/create-supplier']);
}
}
