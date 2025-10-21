import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- pour ngModel
import { TableService, Table } from 'src/app/Core/table.service';

@Component({
  selector: 'app-table-status',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- ajoute FormsModule
  templateUrl: './table-status.component.html',
  styleUrls: ['./table-status.component.scss']
})
export class TableStatusComponent implements OnInit {
  tables: Table[] = [];
  filteredTables: Table[] = []; // <-- liste filtrée
  searchNumber: string = ''; // <-- valeur entrée dans l’input

  constructor(private tableService: TableService) {}

  ngOnInit(): void {
    this.loadTables();
  }

  loadTables() {
    this.tableService.findAll().subscribe(data => {
      this.tables = data;
      this.filteredTables = data; // init avec toutes les tables
    });
  }

  filterTables() {
    if (this.searchNumber.trim() === '') {
      this.filteredTables = this.tables;
    } else {
      this.filteredTables = this.tables.filter(t =>
        t.number.toString().includes(this.searchNumber)
      );
    }
  }

  occupy(table: Table) {
    this.tableService.occupy(table.number).subscribe(() => this.loadTables());
  }

  free(table: Table) {
    this.tableService.free(table.idTable).subscribe(() => this.loadTables());
  }
}
