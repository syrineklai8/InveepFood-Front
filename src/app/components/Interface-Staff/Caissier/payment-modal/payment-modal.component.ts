// src/app/components/Interface-Staff/Caissier/payment-modal/payment-modal.component.ts
import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Order } from 'src/app/Core/order.service';

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  template: `
    <div class="payment-modal-container">
      <h2 mat-dialog-title class="modal-title">
        💳 Paiement de la commande #{{data.order?.idOrder}}
      </h2>

      <mat-dialog-content class="modal-content">
        <p class="total-price">
          Montant total : <strong>{{data.order?.price}} DT</strong>
        </p>

        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Montant donné par le client</mat-label>
          <input matInput type="number" [(ngModel)]="amountGiven" (input)="updateChange()">
        </mat-form-field>

        <p *ngIf="change >= 0" class="change">
          Reste à rendre : <strong>{{change}} DT</strong>
        </p>
      </mat-dialog-content>

      <mat-dialog-actions align="end" class="modal-actions">
        <button mat-stroked-button color="warn" (click)="cancel()">❌ Annuler</button>
        <button 
          mat-raised-button 
          color="primary" 
          class="confirm-btn"
          [disabled]="amountGiven < (data.order?.price || 0)" 
          (click)="confirm()"
        >
          ✅ Confirmer le paiement
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .payment-modal-container {
      min-width: 400px;
      padding: 10px;
    }
    .modal-title {
      text-align: center;
      font-size: 1.4rem;
      font-weight: bold;
      color: #1976d2;
      margin-bottom: 10px;
    }
    .modal-content {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }
    .total-price {
      font-size: 1.2rem;
      font-weight: 500;
      color: #444;
    }
    .change {
      font-size: 1.1rem;
      color: green;
      font-weight: bold;
    }
    .modal-actions {
      margin-top: 15px;
    }
    .confirm-btn {
      font-weight: bold;
      padding: 6px 14px;
    }
    .full-width {
      width: 100%;
    }
  `],
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class PaymentModalComponent {
  amountGiven: number = 0;
  change: number = 0;

  constructor(
    public dialogRef: MatDialogRef<PaymentModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { order: Order }
  ) {}

  updateChange() {
    if (this.data.order?.price !== undefined) {
      this.change = this.amountGiven - this.data.order.price;
    } else {
      this.change = 0;
    }
  }

  confirm() {
    this.dialogRef.close({ paid: true, amountGiven: this.amountGiven, change: this.change });
  }

  cancel() {
    this.dialogRef.close();
  }
}
