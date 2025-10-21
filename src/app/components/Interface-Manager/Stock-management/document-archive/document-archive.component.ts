import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { ArchivedPdfService, ArchivedPdf } from 'src/app/Core/archived-pdf.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-document-archive',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatToolbarModule,
    MatTooltipModule,
    MatPaginatorModule
  ],
  templateUrl: './document-archive.component.html',
  styleUrls: ['./document-archive.component.scss']
})
export class DocumentArchiveComponent implements OnInit, AfterViewInit {
  archivedPdfs: ArchivedPdf[] = [];
  displayedColumns: string[] = ['fileName', 'archiveDate', 'action'];
  dataSource!: MatTableDataSource<ArchivedPdf>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private pdfService: ArchivedPdfService) {}

  ngOnInit(): void {
    this.loadArchivedPdfs();
  }

  ngAfterViewInit(): void {
    if (this.dataSource) {
      this.dataSource.paginator = this.paginator;
    }
  }

  loadArchivedPdfs(): void {
    this.pdfService.getAllArchivedPdfs().subscribe((data) => {
      this.archivedPdfs = data;
      this.dataSource = new MatTableDataSource<ArchivedPdf>(this.archivedPdfs);
      if (this.paginator) {
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  downloadPdf(pdf: ArchivedPdf): void {
    this.pdfService.downloadPdf(pdf.id).subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = pdf.fileName;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }
}
