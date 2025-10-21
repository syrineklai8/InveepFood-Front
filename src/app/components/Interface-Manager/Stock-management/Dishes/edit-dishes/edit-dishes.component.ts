import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'; // Template & reactive forms
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Dishes, DishesService, DishesCategory } from 'src/app/Core/dishes.service';
import { ProductService, Product } from 'src/app/Core/product.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
// Angular Material modules

import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-edit-dishes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatCardModule,
    ReactiveFormsModule // Pour les formulaires réactifs
  ],
  templateUrl: './edit-dishes.component.html',
  styleUrls: ['./edit-dishes.component.scss']
})
export class EditDishesComponent implements OnInit {
    @Input() dishInput!: Dishes;  // 👈 plat reçu
  @Output() close = new EventEmitter<void>(); // 👈 pour signaler fermeture
  dish!: Dishes;
  newIngredient = { productId: '', productName: '', quantity: '' };

  categories = Object.values(DishesCategory);
  availableProducts: Product[] = [];

  constructor(
    private dishesService: DishesService,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

    ngOnInit(): void {
    this.loadProducts();
    if (this.dishInput) {
      this.dish = { ...this.dishInput };
       // 🟢 Calculer prixHT à partir du prix TTC et de la TVA si existant
    if (this.dish.price && this.dish.tva) {
      this.dish.prixHT = this.dish.price / (1 + this.dish.tva / 100);
    } else {
      this.dish.prixHT = this.dish.price || 0;
    }
  }
}
// Getter pour prix TTC
get prixTTC(): number {
  return (this.dish.prixHT || 0) + ((this.dish.prixHT || 0) * (this.dish.tva || 0) / 100);
}
  loadProducts() {
    this.productService.getAllProducts().subscribe(products => {
      this.availableProducts = products;
    });
  }

  onSubmit() {
     // 🟢 Recalcule avant update
  this.dish.price = this.dish.prixHT! + (this.dish.prixHT! * this.dish.tva! / 100);
    if (!this.dish.idDishes) return;
    this.dishesService.updateDish(this.dish.idDishes, this.dish).subscribe({
      next: () => this.close.emit(), // 👈 ferme après update
      error: err => console.error('Error updating dish:', err)
    });
  }

  addIngredient() {
    const selectedProduct = this.availableProducts.find(
      p => p.idProduct === this.newIngredient.productId
    );

    if (selectedProduct && this.newIngredient.quantity) {
      this.dish.productList.push({
        productId: selectedProduct.idProduct!,
        productName: selectedProduct.nameProduct,
        quantity: this.newIngredient.quantity
      });

      this.newIngredient = { productId: '', productName: '', quantity: '' };
    }
  }

  removeIngredient(index: number) {
    this.dish.productList.splice(index, 1);
  }

 goToList() {
    this.close.emit(); // 👈 ferme sans rien faire
  }
  
}
