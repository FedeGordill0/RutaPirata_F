import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Categoria } from '../Interfaces/categoria';
import { DetalleOrden } from '../Interfaces/detalle-orden';
@Injectable({
  providedIn: 'root',
})
export class DetalleOrdenCompraService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getDetalleOrdenCompra(): Observable<DetalleOrden[]> {
    return this.http.get<DetalleOrden[]>(`${this.api_url}/DetalleOrdenCompra`);
  }

  getDetalleOrdenCompraID(id: number): Observable<DetalleOrden> {
    return this.http.get<DetalleOrden>(
      `${this.api_url}/DetalleOrdenCompra/id:int?id=${id}`
    );
  }

  postDetalleOrdenCompra(dc: DetalleOrden): Observable<DetalleOrden> {
    return this.http.post<DetalleOrden>(
      `${this.api_url}/DetalleOrdenCompra`,
      dc
    );
  }

  putDetalleOrdenCompra(
    dc: DetalleOrden,
    id: number
  ): Observable<DetalleOrden> {
    return this.http.put<DetalleOrden>(
      `${this.api_url}/DetalleOrdenCompra/${id}`,
      dc
    );
  }

  deleteDetalleOrdenCompra(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/DetalleOrdenCompra/${id}`);
  }
}
