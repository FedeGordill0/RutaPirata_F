import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Categoria } from '../Interfaces/categoria';
import { FormasEnvio } from '../Interfaces/formas-envio';
import { OrdenCompra } from '../Interfaces/orden-compra';
@Injectable({
  providedIn: 'root',
})
export class OrdenCompraService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getOrdenesCompra(): Observable<OrdenCompra[]> {
    return this.http.get<OrdenCompra[]>(`${this.api_url}/OrdenCompra`);
  }

  getOrdenCompraID(id: number): Observable<OrdenCompra> {
    return this.http.get<OrdenCompra>(
      `${this.api_url}/OrdenCompra/id:int?id=${id}`
    );
  }

  postOrdenCompra(o: OrdenCompra): Observable<OrdenCompra> {
    return this.http.post<OrdenCompra>(`${this.api_url}/OrdenCompra`, o);
  }

  putOrdenCompra(o: OrdenCompra, id: number): Observable<OrdenCompra> {
    return this.http.put<OrdenCompra>(`${this.api_url}/OrdenCompra/${id}`, o);
  }

  deleteOrdenCompra(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/OrdenCompra/${id}`);
  }
}
