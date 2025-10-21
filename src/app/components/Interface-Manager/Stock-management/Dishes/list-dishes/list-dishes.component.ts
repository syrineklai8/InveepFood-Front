import { Component, OnInit } from '@angular/core';
import { Dishes, DishesService } from 'src/app/Core/dishes.service';
import { CommonModule } from '@angular/common';
import { EditDishesComponent } from '../edit-dishes/edit-dishes.component'; // 👈 importer
// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router'; // Pour la navigation
import { MatDialog } from '@angular/material/dialog';
import { RebutsModalComponent } from '../rebuts-modal/rebuts-modal.component';
import { OrderService } from 'src/app/Core/order.service';
import { DeliveryInfoModalComponent } from '../delivery-info-modal/delivery-info-modal.component';
@Component({
  selector: 'app-list-dishes',
  standalone: true,
  imports: [CommonModule, EditDishesComponent , 
    MatCardModule,
    MatGridListModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatListModule,
    RouterModule,

  ], // 👈 inclure Edit
  templateUrl: './list-dishes.component.html',
  styleUrls: ['./list-dishes.component.scss']
})
export class ListDishesComponent implements OnInit {
  dishes: Dishes[] = [];
  selectedDish: Dishes | null = null; // 👈 plat sélectionné
categories: string[] = []; // toutes les catégories disponibles
selectedCategory: string = 'ALL'; // par défaut on affiche tout
  constructor(private dishesService: DishesService , 
              private dialog: MatDialog,
              private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadDishes();
  }

loadDishes() {
  this.dishesService.getAllDishes().subscribe({
    next: (data) => {
      this.dishes = data;
      // Récupérer toutes les catégories uniques
      this.categories = Array.from(new Set(data.map(d => d.dishesCategory)));
      this.categories.unshift('ALL'); // ajouter 'ALL' pour tout afficher
    },
    error: (err) => {
      console.error('Erreur lors du chargement des plats:', err);
    }
  });
}
get filteredDishes(): Dishes[] {
  if(this.selectedCategory === 'ALL') return this.dishes;
  return this.dishes.filter(d => d.dishesCategory === this.selectedCategory);
}

  editDish(dish: Dishes) {
    this.selectedDish = { ...dish }; // 👈 copie pour édition
  }

  deleteDish(id: string) {
    this.dishesService.deleteDish(id).subscribe({
      next: () => this.loadDishes(),
      error: (err) => console.error('Erreur suppression:', err)
    });
  }

  closeEditor() {
    this.selectedDish = null;
    this.loadDishes(); // rafraîchir après update
  }
  openRebutsModal() {
  const dialogRef = this.dialog.open(RebutsModalComponent, {
    width: '600px',
    data: {
      dishes: this.dishes,
      orderId: '' // you can pass the current order ID here
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      const payload = {
        orderId: result.orderId || '', 
        dishes: result.dishes.filter((d: any) => d.quantity > 0),
        comment: result.comment
      };
      this.orderService.saveRebuts(payload).subscribe({
        next: res => console.log('Rebuts saved:', res),
        error: err => console.error('Error saving rebuts', err)
      });
    }
  });
}
openDeliveryInfoModal() {
  const dialogRef = this.dialog.open(DeliveryInfoModalComponent, {
    width: '400px'
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result !== undefined) {
      console.log('✅ Nouveau prix de livraison:', result);
    }
  });
}


}
