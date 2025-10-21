import { Component } from '@angular/core';
import { RecipesService, DishPredictionDTO } from 'src/app/Core/recipes.service'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { from } from 'rxjs';  
// Angular Material imports
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss'],
  standalone: true,             // <-- active le mode standalone si tu veux
  imports: [CommonModule, FormsModule,   MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule]  // <-- importe ici CommonModule et FormsModule
})
export class RecipesComponent {
  dishNameInput: string = '';
  prediction?: DishPredictionDTO;
  loading: boolean = false;
  errorMessage: string = '';
  constructor(private recipesService: RecipesService) {}
/*
  getPrediction() {
  if (!this.dishNameInput.trim()) return;

  this.recipesService.getPrediction(this.dishNameInput).subscribe({
    next: (res) => {
      console.log('Réponse API:', res);  // <--- Ajouté pour debug
      this.prediction = res;
    },
    error: (err) => console.error('Erreur prédiction:', err)
  });
}
*/
 getPrediction() {
    if (!this.dishNameInput.trim()) return;

    this.loading = true;
    this.errorMessage = '';
    this.prediction = undefined;

    this.recipesService.getPrediction(this.dishNameInput).subscribe({
      next: (res) => {
        this.prediction = res;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la récupération de la recette.';
        console.error('Erreur prédiction:', err);
        this.loading = false;
      }
    });
  }
}
