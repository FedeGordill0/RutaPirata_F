import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Entrada } from '../Interfaces/entrada';
import { TipoEntrada } from '../Interfaces/tipo-entrada';
@Injectable({
  providedIn: 'root',
})
export class TipoEntradaService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getTipoEntradas(): Observable<TipoEntrada[]> {
    return this.http.get<TipoEntrada[]>(`${this.api_url}/TipoEntrada`);
  }

  getTipoEntradaID(id: number): Observable<TipoEntrada> {
    return this.http.get<TipoEntrada>(
      `${this.api_url}/TipoEntrada/id:int?id=${id}`
    );
  }

  postTipoEntrada(e: TipoEntrada): Observable<TipoEntrada> {
    return this.http.post<TipoEntrada>(`${this.api_url}/TipoEntrada`, e);
  }

  putTipoEntrada(e: Entrada): Observable<TipoEntrada> {
    return this.http.put<TipoEntrada>(`${this.api_url}/TipoEntrada/${e.id}`, e);
  }

  deleteTipoEntrada(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/TipoEntrada/${id}`);
  }
}
