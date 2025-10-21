import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Table {
  idTable: string;        // <- ajoute ceci
  number: number;
  capacity: number;
  x?: number;
  y?: number;
  isAvailable?: boolean; // ← on utilise ça
}

@Injectable({
  providedIn: 'root'
})
export class TableService {
  private apiUrl = 'http://localhost:8089/examen/table';

  constructor(private http: HttpClient) {}

  create(number: number, capacity: number): Observable<Table> {
    return this.http.post<Table>(`${this.apiUrl}/new-table?number=${number}&capacity=${capacity}`, {});
  }

  findAll(): Observable<Table[]> {
    return this.http.get<Table[]>(`${this.apiUrl}/get-all`);
  }

  updateBasic(id: string, number?: number, capacity?: number): Observable<Table> {
    let params = [];
    if (number !== undefined) params.push(`number=${number}`);
    if (capacity !== undefined) params.push(`capacity=${capacity}`);
    return this.http.put<Table>(`${this.apiUrl}/${id}?${params.join('&')}`, {});
  }

  updateLayout(id: string, x?: number, y?: number): Observable<Table> {
    let params = [];
    if (x !== undefined) params.push(`x=${x}`);
    if (y !== undefined) params.push(`y=${y}`);
    return this.http.put<Table>(`${this.apiUrl}/${id}/layout?${params.join('&')}`, {});
  }

  occupy(number: number): Observable<Table> {
    return this.http.put<Table>(`${this.apiUrl}/occupy/${number}`, {});
  }

  free(id: string): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/free/${id}`, {});
  }
}
