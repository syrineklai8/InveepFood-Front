import { Component, OnInit } from '@angular/core';
import { Order } from 'src/app/Core/order.service';
import { OrderService } from 'src/app/Core/order.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatListModule,
    MatIconModule,
    MatDividerModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  orderHistory: Order[] = [];

  staff: any = null; // objet staff complet du localStorage
  showPointsLevel = false;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    const storedStaffStr = localStorage.getItem('staff');
    if (storedStaffStr) {
      this.staff = JSON.parse(storedStaffStr);
    }

    const clientId = this.staff?.idStaff;
    if (clientId) {
      this.orderService.getOrderHistory(clientId).subscribe({
        next: (orders) => {
          this.orderHistory = orders;
          console.log('Order history loaded:', orders);
        },
        error: (err) => {
          console.error('Error loading order history:', err);
        },
      });
    } else {
      console.error('Client ID not found!');
    }
  }

  togglePointsLevel() {
    this.showPointsLevel = !this.showPointsLevel;
  }

  getLevelColor(level: string): string {
    switch (level) {
      case 'Maître Livreur':
        return 'blue';
      case 'Expert':
        return 'violet';
      case 'Livreur Confirmé':
        return 'green';
      case 'Apprenti':
        return 'orange';
      case 'Débutant':
        return 'goldenrod';
      default:
        return 'gray';
    }
  }
}
