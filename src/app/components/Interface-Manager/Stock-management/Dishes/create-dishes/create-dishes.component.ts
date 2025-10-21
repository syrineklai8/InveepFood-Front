import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Dishes, DishesService, DishesCategory } from 'src/app/Core/dishes.service';
import { ProductService, Product } from 'src/app/Core/product.service';

import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-create-dishes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatButtonModule,
    MatListModule ,
    RouterModule

  ],
  templateUrl: './create-dishes.component.html',
  styleUrls: ['./create-dishes.component.scss']
})
export class CreateDishesComponent {
  dish: Dishes = {
    nameDishe: '',
    dishesCategory: DishesCategory.STARTER,
    price: 0,
      tva: 0, // <-- initialiser la TVA
  prixHT: 0,

    productList: []
  };
 newIngredient = {
  productId: '',
  productName: '',
  quantity: ''
};


  categories = Object.values(DishesCategory);
availableProducts: Product[] = []; // Liste des produits disponibles

 constructor(
  private dishesService: DishesService,
  private productService: ProductService,
  private router: Router
) {
  this.loadProducts();
}

loadProducts() {
  this.productService.getAllProducts().subscribe((products) => {
    this.availableProducts = products;
  });
}


  onSubmit() {
      // Calcul auto avant envoi
this.dish.price = this.dish.prixHT! + (this.dish.prixHT! * this.dish.tva! / 100);

    console.log('Submitting dish:', this.dish);
    this.dishesService.createDish(this.dish).subscribe({
      next: (response) => {
        console.log('Dish created successfully:', response);
        this.router.navigate(['/list-dishes']);
      },
      error: (err) => {
        console.error('Error creating dish:', err);
        if (err.error) {
          console.error('Server error details:', err.error);
        }
      }
    });
  }
  resetForm(): void {
  this.dish = {
    nameDishe: '',
    dishesCategory: DishesCategory.STARTER,
    price: 0,
      tva: 0, // <-- initialiser la TVA
    prixHT: 0,   // ✅ obligé pour éviter undefined

    productList: []
  };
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

    // Réinitialiser le formulaire d’ajout
    this.newIngredient = { productId: '', productName: '', quantity: '' };
  }
}


removeIngredient(index: number) {
  this.dish.productList.splice(index, 1);
}
goToList() {
  this.router.navigate(['/list-dishes']);
}
get prixTTC(): number {
  return (this.dish.prixHT || 0) + ((this.dish.prixHT || 0) * (this.dish.tva || 0) / 100);
}

}