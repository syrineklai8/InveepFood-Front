import { Component, OnInit } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexNonAxisChartSeries
} from 'ng-apexcharts';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { OrderService } from 'src/app/Core/order.service';

@Component({
  selector: 'app-sales-overview',
  standalone: true,
  imports: [CommonModule, MatCardModule, NgApexchartsModule],
  templateUrl: './sales-overview.component.html',
})
export class AppSalesOverviewComponent implements OnInit {
  // Daily Income (Bar Chart)
  dailySeries: ApexAxisChartSeries = [];
  dailyXAxis: ApexXAxis = { categories: [] };
  barChart: ApexChart = { type: 'bar', height: 350 };

  // Weekly Income (Line Chart)
  weeklySeries: ApexAxisChartSeries = [];
  weeklyXAxis: ApexXAxis = { categories: [] };
  lineChart: ApexChart = { type: 'line', height: 350 };

  // Income by Type (Pie Chart)
  typeSeries: ApexNonAxisChartSeries = [];
  typeLabels: string[] = [];
  pieChart: ApexChart = { type: 'pie', height: 350 };

  constructor(private statsService: OrderService) {}

  ngOnInit() {
    this.loadDailyIncome();
    this.loadWeeklyIncome();
    this.loadIncomeByType();
  }

  loadDailyIncome() {
    this.statsService.getDailyIncome().subscribe(data => {
      this.dailyXAxis.categories = Object.keys(data);
      this.dailySeries = [{ name: 'Income', data: Object.values(data) }];
    });
  }

  loadWeeklyIncome() {
    this.statsService.getWeeklyIncome().subscribe(data => {
      this.weeklyXAxis.categories = Object.keys(data);
      this.weeklySeries = [{ name: 'Income', data: Object.values(data) }];
    });
  }

  loadIncomeByType() {
    this.statsService.getIncomeByType().subscribe(data => {
      this.typeLabels = Object.keys(data);
      this.typeSeries = Object.values(data);
    });
  }
}
