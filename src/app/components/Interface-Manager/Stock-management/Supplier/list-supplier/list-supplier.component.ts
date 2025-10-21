// src/app/components/list-supplier/list-supplier.component.ts

import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SupplierService, Supplier } from 'src/app/Core/supplier.service';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-list-supplier',
  templateUrl: './list-supplier.component.html',
  styleUrls: ['./list-supplier.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatTableModule,
    MatPaginatorModule
  ],
})
export class ListSupplierComponent implements OnInit {
  displayedColumns: string[] = ['name', 'phone', 'email', 'product', 'address', 'actions'];

  suppliers: Supplier[] = [];
  dataSource!: MatTableDataSource<Supplier>;
  isLoading = true;
  error: string | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private supplierService: SupplierService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.isLoading = true;
    this.error = null;

    this.supplierService.getAllSuppliers().subscribe({
      next: (data) => {
        this.suppliers = data;

        // Créer le dataSource
        this.dataSource = new MatTableDataSource<Supplier>(this.suppliers);

        // Attacher le paginator **après que dataSource est créé**
        setTimeout(() => {
          if (this.paginator) {
            this.dataSource.paginator = this.paginator;
          }
        });

        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des fournisseurs';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  deleteSupplier(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce fournisseur ?')) {
      this.supplierService.deleteSupplier(id).subscribe({
        next: () => {
          this.suppliers = this.suppliers.filter(s => s.idSupplier !== id);
          this.dataSource.data = this.suppliers; // mettre à jour la table
        },
        error: (err) => {
          console.error(err);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  navigateToCreate(): void {
    this.router.navigate(['/create-supplier']);
  }
}
