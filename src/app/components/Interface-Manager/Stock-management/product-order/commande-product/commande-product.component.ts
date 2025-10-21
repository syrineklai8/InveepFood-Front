import { Component } from '@angular/core';
import {  OnInit } from '@angular/core';
import { SupplierService, Supplier } from 'src/app/Core/supplier.service';
import { ProductService, Product } from 'src/app/Core/product.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-commande-product',
  imports: [CommonModule, FormsModule, 
  MatFormFieldModule,
  MatSelectModule,
  MatListModule,
  MatInputModule,
  MatButtonModule,
      MatCardModule,

  MatIconModule], 
  templateUrl: './commande-product.component.html',
  styleUrl: './commande-product.component.scss',
  standalone: true
})
export class CommandeProductComponent implements OnInit{
    suppliers: Supplier[] = [];
  products: Product[] = [];
  selectedSupplierId: string = '';
  selectedProducts: { product: Product; quantity: number }[] = [];

  constructor(
    private supplierService: SupplierService,
    private productService: ProductService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.supplierService.getAllSuppliers().subscribe(data => this.suppliers = data);
    this.productService.getAllProducts().subscribe(data => this.products = data);
  }

  getProductsBySupplier(): Product[] {
    return this.products.filter(p => p.supplierIds?.includes(this.selectedSupplierId));
  }

  addProduct(product: Product) {
    if (!this.selectedProducts.find(p => p.product.idProduct === product.idProduct)) {
      this.selectedProducts.push({ product, quantity: 1 });
    }
  }

  removeProduct(productId: string) {
    this.selectedProducts = this.selectedProducts.filter(p => p.product.idProduct !== productId);
  }
/* 
  submitOrder() {
    const orderedItems = this.selectedProducts.map(p => ({
      productId: p.product.idProduct,
      productName: p.product.nameProduct,
      quantity: p.quantity
    }));

    const order = {
      supplierId: this.selectedSupplierId,
      orderedItems
    };

    this.http.post('http://localhost:8089/examen/product-orders/create', order).subscribe({
      next: () => {
        alert('Commande envoyée avec succès ✅');
        this.selectedProducts = [];
      },
      error: err => {
        console.error(err);
        alert("Erreur lors de l'envoi de la commande ❌");
      }
    });
  }
*/
submitOrder() {
  const orderedItems = this.selectedProducts.map(p => ({
    productId: p.product.idProduct,
    productName: p.product.nameProduct,
    quantity: p.quantity
  }));

  const order = {
    supplierId: this.selectedSupplierId,
    orderedItems
  };

  this.http.post<any>('http://localhost:8089/examen/product-orders/create', order).subscribe({
    next: (createdOrder) => {
      alert('Commande envoyée avec succès ✅');
      this.selectedProducts = [];

      // Téléchargement PDF avec nom du manager
      const managerName = 'Syrine Klai'; // 🔁 Remplace par le vrai nom s'il est dynamique
      const url = `http://localhost:8089/examen/product-orders/${createdOrder.idOrder}/pdf?managerName=${encodeURIComponent(managerName)}`;
      this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'Commande.pdf';
        a.click();
      });
    },
    error: err => {
      console.error(err);
      alert("Erreur lors de l'envoi de la commande ❌");
    }
  });
}

}
