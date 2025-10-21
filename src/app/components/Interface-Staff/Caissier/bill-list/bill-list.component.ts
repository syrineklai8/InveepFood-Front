import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { OrderService, Order } from 'src/app/Core/order.service';
import { CommonModule } from '@angular/common'; // ✅ Nécessaire pour ngClass
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { InvoiceModalComponent } from '../invoice-modal/invoice-modal.component';
import { FormsModule } from '@angular/forms'; // Pour ngModel

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { MatDialogModule } from '@angular/material/dialog';
import { MatPaginatorModule } from '@angular/material/paginator'; // si tu veux pagination
import { MatSortModule } from '@angular/material/sort';           // si tu veux tri
import { MatTableModule } from '@angular/material/table';

import { PaymentModalComponent } from '../payment-modal/payment-modal.component';
@Component({
  selector: 'app-bill-list',
  imports: [ CommonModule,
  MatButtonModule,
  MatIconModule,
  FormsModule,
  MatFormFieldModule,
  MatInputModule,
  MatDatepickerModule,
  MatNativeDateModule,
  MatDialogModule,
  MatPaginatorModule,
  MatSortModule,
  MatTableModule
   ],
  templateUrl: './bill-list.component.html',
styleUrl: './bill-list.component.scss',
      standalone: true

})
export class BillListComponent implements OnInit{
  displayedColumns: string[] = ['id', 'table',   'dishes',  'price', 'paid', 'action',  'receipt',  'invoice'];

 orders: Order[] = [];
  searchTable: string = '';       // Recherche par numéro de table
filterDate: Date = new Date(); // Par défaut = aujourd'hui


  constructor(private orderService: OrderService , 
              private dialog: MatDialog

  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

   loadOrders() {
    this.orderService.getAllOrders().subscribe(data => {
      // Trier par date décroissante dès le départ
      this.orders = data.sort(
        (a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
      );
    });
  }
/*
  payOrder(order: Order) {
    this.orderService.markAsPaid(order.idOrder!).subscribe(() => {
      order.paid = true;
      alert('✅ Commande payée avec succès.');
    });
  }
  */
 payOrder(order: Order) {
  const dialogRef = this.dialog.open(PaymentModalComponent, {
    width: '400px',
    data: { order }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result?.paid) {
      // Appeler le back-end pour marquer comme payé
      this.orderService.markAsPaid(order.idOrder!).subscribe(() => {
        order.paid = true;
        alert(`✅ Commande payée. Reste à rendre : ${result.change} DT`);
      });
    }
  });
}

  openInvoiceModal(order: Order) {
  const dialogRef = this.dialog.open(InvoiceModalComponent, {
    width: '500px',
    data: { order }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      console.log('Invoice generated:', result);
    }
  });}

   // Getter pour filtrer par date et numéro de table
   // ✅ Filtrage par date et table
  get filteredOrders(): Order[] {
    return this.orders
      .filter(o => !this.searchTable || o.numTable?.toString().includes(this.searchTable))
      .filter(o => 
        this.filterDate
          ? new Date(o.createdAt!).toDateString() === this.filterDate.toDateString()
          : true
      );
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
