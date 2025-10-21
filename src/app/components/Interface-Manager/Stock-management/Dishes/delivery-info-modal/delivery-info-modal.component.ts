import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { SettingsDeliveryService } from 'src/app/Core/settings-delivery.service';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';


import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-delivery-info-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule
  ],
  template: `
    <h2 mat-dialog-title>Prix de livraison</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Prix livraison (DT)</mat-label>
          <input matInput type="number" formControlName="price" />
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="close()">Annuler</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">
        Enregistrer
      </button>
    </mat-dialog-actions>
  `
})
export class DeliveryInfoModalComponent implements OnInit {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private settingsService: SettingsDeliveryService,
    private dialogRef: MatDialogRef<DeliveryInfoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      price: [0, Validators.required]
    });
  }

  ngOnInit(): void {
    this.settingsService.getDeliveryPrice().subscribe({
      next: (price) => this.form.patchValue({ price }),
      error: (err) => console.error('Erreur récupération prix:', err)
    });
  }

  save() {
    const price = this.form.value.price;
    this.settingsService.updateDeliveryPrice(price).subscribe({
      next: () => this.dialogRef.close(price),
      error: (err) => console.error('Erreur maj prix:', err)
    });
  }

  close() {
    this.dialogRef.close();
  }
}
