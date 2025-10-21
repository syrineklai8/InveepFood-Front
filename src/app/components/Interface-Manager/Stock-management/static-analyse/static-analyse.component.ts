// daily-income.component.ts
import { Component, OnInit } from '@angular/core';
import { OrderService ,DailyRevenue} from 'src/app/Core/order.service';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { HttpClient } from '@angular/common/http';

interface Rebut {
  id: string;
  orderId: string;
  dishes: { dish: any; quantity: number }[];
  comment: string;
  createdAt: string;
}
@Component(
  { selector: 'app-static-analyse', 
     templateUrl: './static-analyse.component.html', 
      imports: [CommonModule, MatTableModule, MatCardModule, 
                
      ], 
    styleUrl: './static-analyse.component.scss' }) 
  export class StaticAnalyseComponent {
  incomePerDish: { [dish: string]: number } = {};
  totalRebuts: number = 0;
  rebutsList: Rebut[] = [];
  constructor(private orderService: OrderService , 
              private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadDailyIncome();
        this.loadRebuts();
  this.loadDailyRevenue(); 

  }

  loadDailyIncome() {
    this.orderService.getDailyIncomePerDish().subscribe({
      next: (data) => {
        this.incomePerDish = data;
      },
      error: (err) => {
        console.error('Error loading daily income', err);
      }
    });
  }
  loadRebuts() {
    // total rebuts
    this.http.get<number>('http://localhost:8089/examen/rebuts/count')
      .subscribe({
        next: count => this.totalRebuts = count,
        error: err => console.error('Error loading total rebuts', err)
      });

    // list of rebuts
    this.http.get<Rebut[]>('http://localhost:8089/examen/rebuts/all')
      .subscribe({
        next: list => this.rebutsList = list,
        error: err => console.error('Error loading rebuts list', err)
      });
  }
    // ✅ Nouveau tableau pour le revenu journalier
  dailyRevenue: DailyRevenue[] = [];
   // ✅ Nouvelle méthode
  loadDailyRevenue() {
    this.orderService.getDailyRevenue().subscribe({
      next: (data) => (this.dailyRevenue = data),
      error: (err) => console.error('Error loading daily revenue', err),
    });
  }
}
