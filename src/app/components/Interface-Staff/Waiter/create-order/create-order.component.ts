import { Component, OnInit } from '@angular/core';
import { OrderService, Order, Dishes } from 'src/app/Core/order.service';
import { DishesService } from 'src/app/Core/dishes.service';
import { CommonModule, CurrencyPipe } from '@angular/common'; // <-- IMPORT IMPORTANT
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {  DishesCategory } from 'src/app/Core/dishes.service';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { DishLine } from 'src/app/Core/order.service';
import {MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { TableService, Table } from 'src/app/Core/table.service';

@Component({
  selector: 'app-create-order',
  templateUrl: './create-order.component.html',
  styleUrls: ['./create-order.component.scss'],
  standalone: true,
  imports: [ CommonModule,
  FormsModule , MatCardModule,
  MatGridListModule,
  MatFormFieldModule,
  MatInputModule,
  MatButtonModule
  , MatSelectModule,
  MatOptionModule,
  MatIconModule,
  MatListModule
], 

  providers: [CurrencyPipe] // <-- Nécessaire si tu veux utiliser currency pipe localement

})

export class CreateOrderComponent implements OnInit {
   dishesList: Dishes[] = [];
  filteredDishes: Dishes[] = [];
  selectedDishes: Dishes[] = [];
dishLines: DishLine[] = [];
  tables: Table[] = [];          // ← Toutes les tables
  selectedTable?: Table;         // ← La table choisie
  selectedCategory: DishesCategory | '' = '';
  categories = Object.values(DishesCategory);

  order: Order = {
  dishLines: [],
    notes: '',
    numTable: undefined
  };

  constructor(
    private orderService: OrderService,
    private dishesService: DishesService,
    private tableService: TableService
  ) {}

  ngOnInit() {
    this.dishesService.getAllDishes().subscribe(dishes => {
      this.dishesList = dishes;
      this.filteredDishes = dishes;
    });
     // ✅ Charger toutes les tables
    this.tableService.findAll().subscribe(tables => {
      this.tables = tables;
    });
  }

  filterDishesByCategory() {
    if (this.selectedCategory) {
      this.filteredDishes = this.dishesList.filter(
        dish => dish.dishesCategory === this.selectedCategory
      );
    } else {
      this.filteredDishes = [...this.dishesList];
    }
  }
/*
  toggleDishSelection(dish: Dishes) {
    const index = this.selectedDishes.findIndex(d => d.idDishes === dish.idDishes);
    if (index > -1) {
      this.selectedDishes.splice(index, 1);
    } else {
      this.selectedDishes.push(dish);
    }
    this.order.dishesIds = [...this.selectedDishes];
  }

  isSelected(dish: Dishes): boolean {
    return this.selectedDishes.some(d => d.idDishes === dish.idDishes);
  }
*/
addToOrder(dish: Dishes) {
  const existingLine = this.dishLines.find(line => line.dish.idDishes === dish.idDishes);
  if (existingLine) {
    existingLine.quantity++; // Incrémente si déjà ajouté
  } else {
    this.dishLines.push({ dish, quantity: 1 });
  }

  this.order.dishLines = [...this.dishLines]; // Synchronise avec order
}
selectTable(table: Table) {
  if (!table.isAvailable) return;
  this.selectedTable = table;
  this.order.numTable = table.number;
}


submitOrder() {
  if (!this.selectedTable || this.dishLines.length === 0) {
    alert('Veuillez sélectionner une table et ajouter au moins un plat.');
    return;
  }

  this.order.numTable = this.selectedTable.number;
  this.order.dishLines = [...this.dishLines]; // 🔹 S’assurer que dishLines est bien là
  this.orderService.createOrder(this.order).subscribe({
    next: () => {
      alert('Commande créée avec succès !');

      // Occuper automatiquement la table côté backend
     this.tableService.occupy(this.selectedTable!.number).subscribe(() => {
  this.selectedTable!.isAvailable = false; // vert → rouge
});


      this.dishLines = [];
      this.order = { dishLines: [], notes: '', numTable: undefined };
      this.selectedTable = undefined;
    },
    error: (err) => {
      console.error('Erreur création commande', err);
      alert('Erreur lors de la création de la commande');
    }
  });
}

getQuantity(dish: Dishes): number {
  const line = this.dishLines.find(l => l.dish.idDishes === dish.idDishes);
  return line ? line.quantity : 0;
}

increaseQuantity(dish: Dishes) {
  const existingLine = this.dishLines.find(l => l.dish.idDishes === dish.idDishes);
  if (existingLine) {
    existingLine.quantity++;
  } else {
    this.dishLines.push({ dish, quantity: 1 });
  }
}

decreaseQuantity(dish: Dishes) {
  const index = this.dishLines.findIndex(l => l.dish.idDishes === dish.idDishes);
  if (index > -1) {
    if (this.dishLines[index].quantity > 1) {
      this.dishLines[index].quantity--;
    } else {
      this.dishLines.splice(index, 1);
    }
  }
}
getTotalPrice(): number {
  return this.dishLines.reduce((total, line) => 
    total + (line.dish.price * line.quantity), 0);
}

}
