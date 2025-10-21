import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export enum DishesCategory {
  STARTER = 'STARTER',
  MAIN = 'MAIN',
  DESSERT = 'DESSERT',
  DRINK = 'DRINK',
  FASTFOOD = 'FASTFOOD'

}
export interface IngredientLine {
  productId?: string;
  productName: string;
  quantity: string;
}

export interface Dishes {
  idDishes?: string;
  nameDishe: string;
  dishesCategory: DishesCategory;
  price: number;
  prixHT ?: number; // ← prix HT
    tva: 0, // <-- initialiser la TVA
  productList: IngredientLine[];  // ← au lieu de Product[]
    image?: string; // AJOUTÉ pour afficher l’image
    
}

export interface Product {
  id?: string;
  name: string;
  currentQuantity?: number;
  unitOfMeasure?: string;
  expirationDate?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class DishesService {
  private apiUrl = `${environment.apiUrl}/dishes`;

  constructor(private http: HttpClient) { }

  createDish(dish: Dishes): Observable<Dishes> {
    return this.http.post<Dishes>(`${this.apiUrl}/create`, dish);
  }

  getAllDishes(): Observable<Dishes[]> {
    return this.http.get<Dishes[]>(`${this.apiUrl}/getall`);
  }

  updateDish(id: string, dish: Dishes): Observable<Dishes> {
  return this.http.put<Dishes>(`${this.apiUrl}/edit/${id}`, dish);
}


  deleteDish(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  //test for the upload image 
createDishUpload(dishFormData: FormData) {
  return this.http.post<Dishes>(this.apiUrl + '/createUp', dishFormData);
}


}