import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DishPredictionDTO {
  dishName: string;
  ingredients: string;
  recipeNotes: string;
}

@Injectable({
  providedIn: 'root'
})
export class RecipesService {
  private aiApiUrl = 'http://localhost:5000/predict';  // URL API Flask

  constructor(private http: HttpClient) {}

  getPrediction(dishName: string): Observable<DishPredictionDTO> {
    return this.http.post<DishPredictionDTO>(this.aiApiUrl, { dish_name: dishName });
  }
}
