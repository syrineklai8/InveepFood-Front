import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
interface DishStat {
  dish: string;
  ordered_times: number;
}

@Injectable({
  providedIn: 'root'
})

export class TopDishesOrderedService {

 private baseUrl = 'http://localhost:8089/examen/stat'; 

  constructor(private http: HttpClient) {}

  getTopDishes() {
    return this.http.get<any[]>(`${this.baseUrl}/top-dishes`);
  }

}
