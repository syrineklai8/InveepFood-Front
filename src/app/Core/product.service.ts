import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// product.service.ts
export interface Product {
  idProduct?: string;
  nameProduct: string;
  imageProduct?: string; 
  currentQuantity: number;
  unitOfMeasure: string;
    productCategory: 'FRUIT' | 'VEGETABLES' | 'MEAT' | 'POULTRY' | 'BAKERY'| 'DRINKS';
  expirationDate: string; 
    supplierIds?: string[]; 
      purchaseHistory?: PurchaseHistory[]; // ✅ AJOUTÉ
  isFinishedProduct: false,
  sellingPrice: 0

}
// Ajoute aussi l'interface pour PurchaseHistory
export interface PurchaseHistory {
  purchaseDate: string;    // correspond à LocalDate côté backend
  addedQuantity: number;
  purchasePrice: number;
  supplierId: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

 private baseUrl = 'http://localhost:8089/examen/product';

  constructor(private http: HttpClient) {}

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/create`, product);
  }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/getall`);
  }

  updateProduct(id: string, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/${id}`, product);
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
addQuantity(id: string, quantityToAdd: number, purchasePrice: number, supplierId: string): Observable<Product> {
  return this.http.post<Product>(
    `${this.baseUrl}/${id}/add-quantity?quantityToAdd=${quantityToAdd}&purchasePrice=${purchasePrice}&supplierId=${supplierId}`,
    {}
  );
}

}
