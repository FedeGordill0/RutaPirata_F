import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductoXTienda } from '../Interfaces/producto-xtienda';

@Injectable({
  providedIn: 'root',
})
export class ProductoXTiendaService {
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getProductosXTiendas(): Observable<ProductoXTienda[]> {
    return this.http.get<ProductoXTienda[]>(
      `${this.api_url}/ProductosXTiendas`
    );
  }

  getProductosPorTienda(idTienda: number) {
    return this.http.get<any[]>(
      `${this.api_url}/ProductosXTiendas/por-tienda/${idTienda}`
    );
  }
  getProductoXTiendaID(id: any): Observable<ProductoXTienda> {
    return this.http.get<ProductoXTienda>(
      `${this.api_url}/ProductosXTiendas/id:int?id=${id}`
    );
  }

  postProductoXTienda(pt: ProductoXTienda): Observable<ProductoXTienda> {
    return this.http.post<ProductoXTienda>(
      `${this.api_url}/ProductosXTiendas`,
      pt
    );
  }

  putProductoXTienda(
    pt: ProductoXTienda,
    id: number
  ): Observable<ProductoXTienda> {
    return this.http.put<ProductoXTienda>(
      `${this.api_url}/ProductosXTiendas/${id}`,
      pt
    );
  }

  deleteProductoXTienda(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/ProductosXTiendas/${id}`);
  }
}
