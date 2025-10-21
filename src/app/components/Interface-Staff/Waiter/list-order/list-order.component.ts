import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService, Order } from 'src/app/Core/order.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-list-order',
  standalone: true,
  templateUrl: './list-order.component.html',
  styleUrls: ['./list-order.component.scss'],
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressSpinnerModule, MatChipsModule, MatProgressBarModule, MatButtonModule]
})
export class ListOrderComponent implements OnInit {
  orders: Order[] = [];

  constructor(private orderService: OrderService) {}

ngOnInit(): void {
  this.orderService.getAllOrders().subscribe({
    next: (data) => {
      // Only keep orders that have a table number
      this.orders = data.filter(order => order.numTable != null);
    },
    error: (err) => console.error('Erreur chargement commandes', err)
  });
}
generateReceipt(order: Order, print: boolean = false) {
  const user = JSON.parse(localStorage.getItem('staff')!);
  const cashierId = user?.idStaff;

  this.orderService.generateInvoice(order.idOrder!, cashierId).subscribe({
    next: (pdfBlob) => {
      const blob = new Blob([pdfBlob], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);

      if (print) {
        const newWindow = window.open(url);
        if (newWindow) {
          newWindow.onload = () => {
            newWindow.focus();
            newWindow.print();
          };
        }
      } else {
        const a = document.createElement('a');
        a.href = url;
        a.download = `receipt_${order.idOrder}.pdf`;
        a.click();
      }
      window.URL.revokeObjectURL(url);
    },
    error: (err) => console.error("❌ Error generating receipt", err)
  });
}

}
