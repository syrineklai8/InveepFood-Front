import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DishesCategory } from './dishes.service';

export interface Dishes {
  idDishes?: string;
  nameDishe: string;
  dishesCategory: DishesCategory;
  price: number;
    image?: string; // AJOUTÉ pour afficher l’image
      tva: 0, // <-- initialiser la TVA

}
export interface DailyRevenue {
  id: string;   // la date
  total: number; // revenu du jour
}
export interface Client {
  _id: string;
  email: string;
  address?: string;
  createdAt?: string;
}
interface Rebut {
  id: string;
  orderId: string;
  dishes: { dish: any; quantity: number }[];
  comment: string;
  createdAt: string;
}

export interface Order {
  idOrder?: string;
  orderStatus?: string;
  notes?: string;
  price?: number;
  numTable?: number;
  phone?: string;  
  address?: string;
  paymentMethod?: string;    
  // ✅ seulement email et date
  client?: Client;
  createdAt?: string;
 // dishesIds: Dishes[];
  tableId?: string;
    paid?: boolean; // 👈 AJOUTER CETTE LIGNE
      dishLines: DishLine[]; // ✅ remplacé dishesIds


}
export interface DishLine {
  dish: Dishes;
  quantity: number;
}


@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:8089/examen/order'; // URL de ton backend
    private rebutUrl = 'http://localhost:8089/examen/rebuts'; // <-- URL rebuts
  private baseUrl = 'http://localhost:8089/examen/stat';


  constructor(private http: HttpClient) { }

  createOrder(order: Order): Observable<Order> {
  const user = JSON.parse(localStorage.getItem('staff')!);
  const clientId = user?.idStaff;
  return this.http.post<Order>(`${this.apiUrl}/create/${clientId}`, order);
}
getOrderHistory(clientId: string): Observable<Order[]> {
  return this.http.get<Order[]>(`${this.apiUrl}/client/${clientId}/orders`);
}



  getAllOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}/getall`);
  }

  updateOrder(id: string, order: Order): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/${id}`, order);
  }

  deleteOrder(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
// order.service.ts
startOrder(orderId: string): Observable<Order> {
  return this.http.put<Order>(`${this.apiUrl}/start/${orderId}`, {}); // PUT avec corps vide
}
markAsPaid(orderId: string): Observable<Order> {
  return this.http.put<Order>(`${this.apiUrl}/mark-paid/${orderId}`, {});
}

getReadyDeliveryOrders(): Observable<Order[]> {
  return this.http.get<Order[]>(`${this.apiUrl}/delivery/ready`);
}

markOutForDelivery(orderId: string, staffId: string): Observable<Order> {
  return this.http.put<Order>(`${this.apiUrl}/delivery/out-for-delivery/${orderId}?staffId=${staffId}`, {});
}


markDelivered(orderId: string): Observable<Order> {
  return this.http.put<Order>(`${this.apiUrl}/delivery/delivered/${orderId}`, {});
}
markAsReady(orderId: string): Observable<Order> {
  return this.http.put<Order>(`${this.apiUrl}/mark-ready/${orderId}`, {});
}

getDailyIncome(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.apiUrl}/stats/daily-income`);
  }

  getWeeklyIncome(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.apiUrl}/stats/weekly-income`);
  }

  getIncomeByType(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.apiUrl}/stats/income-by-type`);
  }

generateInvoice(orderId: string, cashierId: string): Observable<Blob> {
  return this.http.post(`${this.apiUrl.replace('/order', '')}/invoice/generate-recu/${orderId}?cashierId=${cashierId}`, 
      {}, { responseType: 'blob' });
}
getDailyIncomePerDish(): Observable<{ [dish: string]: number }> {
    return this.http.get<{ [dish: string]: number }>(`${this.apiUrl}/daily-income`);
  }

saveRebuts(payload: any): Observable<any> {
  return this.http.post('http://localhost:8089/examen/rebuts/create', payload);
}
  // ➤ Rebuts methods
  getAllRebuts(): Observable<Rebut[]> {
    return this.http.get<Rebut[]>(`${this.rebutUrl}/all`);
  }

  getTotalRebuts(): Observable<number> {
    return this.http.get<number>(`${this.rebutUrl}/count`);
  }
    // ⚡ get recette par date 
  getDailyRevenue(): Observable<DailyRevenue[]> {
    return this.http.get<DailyRevenue[]>(`${this.baseUrl}/daily-revenue`);
  }

}
