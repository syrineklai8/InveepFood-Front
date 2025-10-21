import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {  OnInit } from '@angular/core';
import { Dishes, DishesService } from 'src/app/Core/dishes.service';
import { DishLine, Order, OrderService } from 'src/app/Core/order.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { DishesCategory } from 'src/app/Core/dishes.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SettingsDeliveryService } from 'src/app/Core/settings-delivery.service'; // ✅ import du service de livraison

@Component({
  selector: 'app-order-dishes',
  imports: [ CommonModule, FormsModule , MatFormFieldModule, MatInputModule, MatSelectModule, MatDialogModule, 
    MatButtonModule , MatDividerModule,
    TranslateModule],
      standalone: true, // ⚠️ important si c'est un composant standalone

  templateUrl: './order-dishes.component.html',
  styleUrl: './order-dishes.component.scss'
})
export class OrderDishesComponent implements OnInit {
  dishes: Dishes[] = [];
  selectedDishes: { dish: Dishes; quantity: number }[] = [];
  totalPrice: number = 0;
   deliveryPrice: number = 0;   // ✅ prix de livraison récupéré depuis backend
  finalTotal: number = 0;      // ✅ somme totale à payer (commande + livraison)
  showTotal: boolean = false;
  filteredDishes: Dishes[] = [];

  showModal: boolean = false;
  formData = {
    address: '',
    notes: '',
    phone: '',
    paymentMethod: ''
  };
categories = Object.values(DishesCategory); // Liste des catégories
  selectedCategory: DishesCategory | null = null; // Catégorie sélectionnée

  constructor(
    private dishesService: DishesService,
    private orderService: OrderService,
    private translate: TranslateService,
        private deliveryService: SettingsDeliveryService // ✅ injection du service

  ) {}

  ngOnInit(): void {
    this.dishesService.getAllDishes().subscribe(data => {
      this.dishes = data;
      this.filteredDishes = data; // Afficher tous au départ
    });
    // ✅ Charger le prix de livraison dès le début
    this.deliveryService.getDeliveryPrice().subscribe(price => {
      this.deliveryPrice = price;
    });

  }

  filterByCategory(category: DishesCategory | null) {
    this.selectedCategory = category;
    if (category) {
      this.filteredDishes = this.dishes.filter(d => d.dishesCategory === category);
    } else {
      this.filteredDishes = this.dishes;
    }
  }


  addDish(dish: Dishes) {
    const found = this.selectedDishes.find(d => d.dish.idDishes === dish.idDishes);
    if (found) {
      found.quantity++;
    } else {
      this.selectedDishes.push({ dish, quantity: 1 });
    }
  }

  removeDish(dish: Dishes) {
    const index = this.selectedDishes.findIndex(d => d.dish.idDishes === dish.idDishes);
    if (index !== -1) {
      if (this.selectedDishes[index].quantity > 1) {
        this.selectedDishes[index].quantity--;
      } else {
        this.selectedDishes.splice(index, 1);
      }
    }
  }

  getQuantity(dish: Dishes): number {
    return this.selectedDishes.find(d => d.dish.idDishes === dish.idDishes)?.quantity || 0;
  }

  openModal() {
    this.totalPrice = this.selectedDishes.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
        this.finalTotal = this.totalPrice + this.deliveryPrice; // ✅ prix total avec livraison
    this.showTotal = true;
    this.showModal = true;
  }

  cancelModal() {
    this.showModal = false;
    this.formData = {
      address: '',
      notes: '',
      phone: '',
      paymentMethod: ''
    };
  }

  submitOrder() {
    if (!this.formData.paymentMethod) {
      alert("Veuillez sélectionner une méthode de paiement.");
      return;
    }

    if (this.formData.paymentMethod === 'cash') {
      const dishLines: DishLine[] = this.selectedDishes.map(item => ({
        dish: item.dish,
        quantity: item.quantity
      }));

      const order: Order = {
        dishLines: dishLines,
        notes: this.formData.notes,
        phone: this.formData.phone ,
        address: this.formData.address,
        paymentMethod: this.formData.paymentMethod,
      price: this.finalTotal,  // ✅ on enregistre le prix avec livraison
        paid: true
      };

      this.orderService.createOrder(order).subscribe({
        next: response => {
          alert('Commande envoyée avec succès !');
          this.selectedDishes = [];
          this.totalPrice = 0;
          this.showTotal = false;
          this.cancelModal();
        },
        error: err => {
          alert('Erreur lors de la création de la commande.');
          console.error(err);
        }
      });
    }
  }
  
}
