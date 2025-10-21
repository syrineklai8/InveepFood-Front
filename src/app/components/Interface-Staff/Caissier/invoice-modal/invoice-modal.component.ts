import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-invoice-modal',
  templateUrl: './invoice-modal.component.html',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDialogModule,
    MatButtonModule
  ]
})
export class InvoiceModalComponent implements OnInit {
  clientForm: FormGroup;
  taxIdGenerated: string = '';
  createdClient: any = null; // stocke le client créé

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    public dialogRef: MatDialogRef<InvoiceModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.clientForm = this.fb.group({
      nameClient: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: [''],
      phoneNumber: [''],
      clientType: ['INDIVIDUAL', Validators.required],
      companyName: [''],
      taxId: ['']
    });

    // Générer un taxId automatiquement si type = PROFESSIONAL
    this.clientForm.get('clientType')?.valueChanges.subscribe(type => {
      if (type === 'PROFESSIONAL') {
        const randomTax = Math.floor(100000 + Math.random() * 900000); // 6 chiffres aléatoires
        this.clientForm.get('taxId')?.setValue(randomTax.toString());
        this.clientForm.get('companyName')?.setValidators([Validators.required]);
      } else {
        this.clientForm.get('taxId')?.setValue('');
        this.clientForm.get('companyName')?.clearValidators();
        this.clientForm.get('companyName')?.setValue('');
      }
      this.clientForm.get('companyName')?.updateValueAndValidity();
    });
  }

  saveClient() {
    const clientData = this.clientForm.value;
    this.http.post<any>('http://localhost:8089/examen/client/create', clientData)
      .subscribe(client => {
        this.createdClient = client; // client enregistré
        alert('Client créé avec succès ! Vous pouvez maintenant générer la facture.');
      });
  }

  generateInvoice() {
    if (!this.createdClient) {
      alert('Veuillez d’abord créer le client !');
      return;
    }

    this.http.post<any>(
      `http://localhost:8089/examen/invoice/create?orderId=${this.data.order.idOrder}&clientId=${this.createdClient.idClient}&totalAmount=${this.data.order.price}`,
      {}
    ).subscribe(invoice => {
      // Télécharger le PDF
      this.http.get(`http://localhost:8089/examen/invoice/generate/${invoice.idInvoice}`, { responseType: 'blob' })
        .subscribe((blob: Blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `invoice_${invoice.idInvoice}.pdf`;
          a.click();
          window.URL.revokeObjectURL(url);
          this.dialogRef.close(invoice);
        });
    });
  }
}
