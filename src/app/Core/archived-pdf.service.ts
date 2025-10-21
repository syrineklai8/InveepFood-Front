import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface ArchivedPdf {
 id: string;
  fileName: string;
  orderId: string;
  archiveDate: string;
  pdfContent?: string; // facultatif si non renvoyé dans la liste
}

@Injectable({
  providedIn: 'root'
})
export class ArchivedPdfService {

 private baseUrl = 'http://localhost:8089/examen/product-orders';

  constructor(private http: HttpClient) {}

  getAllArchivedPdfs(): Observable<ArchivedPdf[]> {
    return this.http.get<ArchivedPdf[]>(`${this.baseUrl}/archived-pdfs`);
  }

  downloadPdf(id: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/archived-pdfs/${id}/download`, {
      responseType: 'blob'
    });
  }}
