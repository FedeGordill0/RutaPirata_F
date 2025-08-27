import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
@Injectable({
  providedIn: 'root',
})
export class PartidoService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getPartidos(): Observable<Partido[]> {
    return this.http.get<Partido[]>(`${this.api_url}/Partido`);
  }

  getPartidoID(id: number): Observable<Partido> {
    return this.http.get<Partido>(`${this.api_url}/Partido/id:int?id=${id}`);
  }

  postPartido(p: Partido): Observable<Partido> {
    return this.http.post<Partido>(`${this.api_url}/Partido`, p);
  }

  putPartido(p: Partido): Observable<Partido> {
    return this.http.put<Partido>(`${this.api_url}/Partido/${p.id}`, p);
  }

  deletePartido(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/Partido/${id}`);
  }
}
