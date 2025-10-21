import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from 'src/app/Core/order.service';
import { MatCardModule } from '@angular/material/card';
import { MatChip } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon'; // <-- IMPORTANT

@Component({
  selector: 'app-order-for-delivery',
  templateUrl: './order-for-delivery.component.html',
  styleUrl: './order-for-delivery.component.scss',
  standalone: true,
  imports: [
    MatCardModule, MatChip, MatButtonModule, CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatDatepickerModule, MatNativeDateModule, 
    MatIconModule // <-- IMPORTANT pour les icônes
  ]
})
export class OrderForDeliveryComponent implements OnInit {
  readyOrders: Order[] = [];
  filterDate: Date | null = null;
  searchAddress: string = '';

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getReadyDeliveryOrders().subscribe({
      next: data => this.readyOrders = data,
      error: err => console.error('❌ Error loading delivery orders', err)
    });
  }

  get filteredOrders(): Order[] {
    return this.readyOrders.filter(order => {
      const matchesDate = this.filterDate
        ? new Date(order.createdAt!).toDateString() === this.filterDate.toDateString()
        : true;

      const matchesAddress = this.searchAddress
        ? order.address?.toLowerCase().includes(this.searchAddress.toLowerCase())
        : true;

      return matchesDate && matchesAddress;
    });
  }

  startDelivery(order: Order) {
    const staff = JSON.parse(localStorage.getItem('staff')!);
    const staffId = staff?.idStaff;
    if (!staffId) {
      alert('Deliveryman not identified!');
      return;
    }
    this.orderService.markOutForDelivery(order.idOrder!, staffId).subscribe(updated => {
      order.orderStatus = updated.orderStatus;
    });
  }

  finishDelivery(order: Order) {
    this.orderService.markDelivered(order.idOrder!).subscribe(updated => {
      order.orderStatus = updated.orderStatus;
    });
  }
}
