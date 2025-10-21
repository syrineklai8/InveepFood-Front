import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SettingsDeliveryService {
  private apiUrl = 'http://localhost:8089/examen/delivery-settings';

  constructor(private http: HttpClient) {}

  getDeliveryPrice(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/get-price`);
  }

  updateDeliveryPrice(price: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/price?price=${price}`, {});
  }
}
