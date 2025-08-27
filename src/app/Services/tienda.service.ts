import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Categoria } from '../Interfaces/categoria';
import { Tienda } from '../Interfaces/tienda';
@Injectable({
  providedIn: 'root',
})
export class TiendaService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getTiendas(): Observable<Tienda[]> {
    return this.http.get<Tienda[]>(`${this.api_url}/Tienda`);
  }

  getTiendaID(id: number): Observable<Tienda> {
    return this.http.get<Tienda>(`${this.api_url}/Tienda/id:int?id=${id}`);
  }

  postTienda(t: Tienda): Observable<Tienda> {
    return this.http.post<Tienda>(`${this.api_url}/Tienda`, t);
  }

  putTienda(t: Tienda, id: number): Observable<Tienda> {
    return this.http.put<Tienda>(`${this.api_url}/Tienda/${id}`, t);
  }

  deleteTienda(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/Tienda/${id}`);
  }
}
