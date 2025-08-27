import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Entrada } from '../Interfaces/entrada';
@Injectable({
  providedIn: 'root',
})
export class EntradaService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getEntradas(): Observable<Entrada[]> {
    return this.http.get<Entrada[]>(`${this.api_url}/Entrada`);
  }

  getEntradaID(id: number): Observable<Entrada> {
    return this.http.get<Entrada>(`${this.api_url}/Entrada/id:int?id=${id}`);
  }

  postEntrada(e: Entrada): Observable<Entrada> {
    return this.http.post<Entrada>(`${this.api_url}/Entrada`, e);
  }

  putEntrada(e: Entrada): Observable<Entrada> {
    return this.http.put<Entrada>(`${this.api_url}/Entrada/${e.id}`, e);
  }

  deleteEntrada(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/Entrada/${id}`);
  }

  // Obtiene todas las entradas con sus tipos
  getTiposPorEntrada(idEntrada: number): Observable<any> {
    return this.http.get<any>(
      `${this.api_url}/TipoEntrada/por-entrada/${idEntrada}`
    );
  }
}
