import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MaterialModule } from 'src/app/material.module';
import { TopDishesOrderedService } from 'src/app/Core/top-dishes-ordered.service';
import { CommonModule } from '@angular/common'; // ✅ Import nécessaire pour *ngFor

interface stats {
    id: number;
    time: string;
    color: string;
    title?: string;
    subtext?: string;
    link?: string;
}

@Component({
    selector: 'app-recent-transactions',
    imports: [NgApexchartsModule, MaterialModule , CommonModule ],
    templateUrl: './recent-transactions.component.html',
})
export class AppRecentTransactionsComponent {
  topDishes: any[] = [];

  constructor(private topDishesService: TopDishesOrderedService) {}

  ngOnInit(): void {
    this.topDishesService.getTopDishes().subscribe(data => {
      this.topDishes = data;
    });
  }
}
