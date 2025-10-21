import { Component, OnInit } from '@angular/core';
import { TableService, Table } from 'src/app/Core/table.service';

import { FormsModule } from '@angular/forms';   // ✅ importer
import { CommonModule } from '@angular/common'; // ✅ importer
@Component({
  selector: 'app-table-list',
  templateUrl: './table-list.component.html',
    imports: [
    FormsModule,        // ✅ indispensable pour [(ngModel)]
    CommonModule,    // ✅ indispensable pour *ngFor et *ngIf
  
  ],
  styleUrls: ['./table-list.component.scss']
})
export class TableListComponent implements OnInit {
  tables: Table[] = [];
  newNumber!: number;
  newCapacity!: number;

  constructor(private tableService: TableService) {}

  ngOnInit(): void {
    this.loadTables();
  }

  loadTables() {
    this.tableService.findAll().subscribe(data => {
      this.tables = data;
    });
  }

  createTable() {
    if (!this.newNumber || !this.newCapacity) return;
    this.tableService.create(this.newNumber, this.newCapacity).subscribe(() => {
      this.loadTables();
      this.newNumber = 0;
      this.newCapacity = 0;
    });
  }

  occupy(table: Table) {
    this.tableService.occupy(table.number).subscribe(() => this.loadTables());
  }

  free(table: Table) {
    this.tableService.free(table.idTable).subscribe(() => this.loadTables());
  }
}
