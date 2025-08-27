import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Categoria } from '../Interfaces/categoria';
@Injectable({
  providedIn: 'root',
})
export class CategoriaService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.api_url}/Categoria`);
  }

  getCategoriaID(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(
      `${this.api_url}/Categoria/id:int?id=${id}`
    );
  }

  postCategoria(c: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(`${this.api_url}/Categoria`, c);
  }

  putCategoria(c: Categoria, id: number): Observable<Categoria> {
    return this.http.put<Categoria>(`${this.api_url}/Categoria/${id}`, c);
  }

  deleteCategoria(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/Categoria/${id}`);
  }
}
