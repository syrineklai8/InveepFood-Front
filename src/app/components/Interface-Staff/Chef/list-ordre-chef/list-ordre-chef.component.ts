import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { OrderService, Order } from 'src/app/Core/order.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { FormsModule } from '@angular/forms';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatPaginatorIntl } from '@angular/material/paginator';

@Component({
  selector: 'app-list-ordre-chef',
  imports: [
    CommonModule,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    MatButtonToggleModule,
    FormsModule,
    MatPaginatorModule
  ],
  templateUrl: './list-ordre-chef.component.html',
  styleUrls: ['./list-ordre-chef.component.scss'],
  standalone: true
})
export class ListOrdreChefComponent implements AfterViewInit {
  orders: Order[] = [];
  filterType: 'ALL' | 'LOCAL' | 'DELIVERY' = 'ALL';

  // Pagination
  pageSize = 5;
  currentPage = 0;
  pagedOrders: Order[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderService.getAllOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.updatePagedOrders();
      },
      error: (err) => console.error('Erreur chargement commandes', err)
    });
  }

  ngAfterViewInit(): void {
    this.paginator.page.subscribe(() => this.updatePagedOrders());
  }

  // 🔹 Pagination logic
  updatePagedOrders(): void {
    const filtered = this.filteredOrders;
    const startIndex = this.paginator ? this.paginator.pageIndex * this.paginator.pageSize : 0;
    const endIndex = startIndex + (this.paginator ? this.paginator.pageSize : this.pageSize);
    this.pagedOrders = filtered.slice(startIndex, endIndex);
  }

  // Filtrage
  get filteredOrders(): Order[] {
    return this.orders
      .filter(order => order.orderStatus !== 'DELIVERED' && order.orderStatus !== 'OUT_FOR_DELIVERY')
      .filter(order => {
        if (this.filterType === 'LOCAL') return !!order.numTable;
        if (this.filterType === 'DELIVERY') return !order.numTable;
        return true;
      });
  }

  startOrder(order: Order): void {
    this.orderService.startOrder(order.idOrder!).subscribe({
      next: (updated) => {
        order.orderStatus = updated.orderStatus;
        console.log('✅ Order started successfully');
        this.updatePagedOrders();
      },
      error: (err) => console.error("❌ Erreur lors du démarrage de la commande", err)
    });
  }

  markAsReady(order: Order): void {
    this.orderService.markAsReady(order.idOrder!).subscribe({
      next: (updatedOrder) => {
        order.orderStatus = updatedOrder.orderStatus;
        console.log('✅ Order marked as READY_TO_SERVE');
        this.updatePagedOrders();
      },
      error: (err) => console.error("❌ Failed to mark order as ready", err)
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

  getCardClass(order: Order): string {
    if (order.orderStatus === 'IN_PROGRESS') return 'in-progress';
    if (order.orderStatus === 'READY_TO_SERVE') return 'ready-to-serve';
    return '';
  }
}
