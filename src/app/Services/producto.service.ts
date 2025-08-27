import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Categoria } from '../Interfaces/categoria';
import { FormasEnvio } from '../Interfaces/formas-envio';
import { Producto } from '../Interfaces/producto';
@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.api_url}/Productos`);
  }

  getProductoID(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.api_url}/Productos/id:int?id=${id}`);
  }

  postProducto(p: Producto): Observable<Producto> {
    return this.http.post<Producto>(`${this.api_url}/Productos`, p);
  }

  putProducto(p: Producto, id: number): Observable<Producto> {
    return this.http.put<Producto>(`${this.api_url}/Productos/${id}`, p);
  }

  deleteProducto(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/Productos/${id}`);
  }
}
