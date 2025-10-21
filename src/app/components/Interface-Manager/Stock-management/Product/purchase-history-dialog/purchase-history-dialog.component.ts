import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { Supplier } from 'src/app/Core/supplier.service';

@Component({
  selector: 'app-purchase-history-dialog',
  standalone: true,

  imports: [CommonModule, MatDialogModule, MatTableModule],
  template: `
    <h2 mat-dialog-title>Historique des achats</h2>
    <div mat-dialog-content>
      <table mat-table [dataSource]="data.purchaseHistory" class="mat-elevation-z8 full-width-table">

        <ng-container matColumnDef="date">
          <th mat-header-cell *matHeaderCellDef>Date</th>
          <td mat-cell *matCellDef="let h">{{ h.purchaseDate | date }}</td>
        </ng-container>

        <ng-container matColumnDef="quantity">
          <th mat-header-cell *matHeaderCellDef>Quantité ajoutée</th>
          <td mat-cell *matCellDef="let h">{{ h.addedQuantity }}</td>
        </ng-container>

        <ng-container matColumnDef="price">
          <th mat-header-cell *matHeaderCellDef>Prix</th>
<td mat-cell *matCellDef="let h">{{ h.purchasePrice | number:'1.2-2' }} DT</td>
        </ng-container>

        <ng-container matColumnDef="supplier">
          <th mat-header-cell *matHeaderCellDef>Fournisseur</th>
          <td mat-cell *matCellDef="let h">{{ getSupplierName(h.supplierId) }}</td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="columns"></tr>
        <tr mat-row *matRowDef="let row; columns: columns"></tr>
      </table>
    </div>
  `,
  styles: [`
    table {
      width: 100%;
    }
  `]
})
export class PurchaseHistoryDialogComponent {
  columns = ['date', 'quantity', 'price', 'supplier'];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { purchaseHistory: any[], suppliers: Supplier[] }
  ) {}

  getSupplierName(id: string) {
    return this.data.suppliers.find(s => s.idSupplier === id)?.nameSupplier || '';
  }
}
