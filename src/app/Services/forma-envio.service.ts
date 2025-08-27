import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { Partido } from '../Interfaces/partido';
import { Categoria } from '../Interfaces/categoria';
import { FormasEnvio } from '../Interfaces/formas-envio';
@Injectable({
  providedIn: 'root',
})
export class FormaEnvioService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getFormaEnvios(): Observable<FormasEnvio[]> {
    return this.http.get<FormasEnvio[]>(`${this.api_url}/FormasEnvio`);
  }

  getFormaEnvioID(id: number): Observable<FormasEnvio> {
    return this.http.get<FormasEnvio>(
      `${this.api_url}/FormasEnvio/id:int?id=${id}`
    );
  }

  postFormaEnvio(f: FormasEnvio): Observable<FormasEnvio> {
    return this.http.post<FormasEnvio>(`${this.api_url}/FormasEnvio`, f);
  }

  putFormaEnvio(f: FormasEnvio): Observable<FormasEnvio> {
    return this.http.put<FormasEnvio>(`${this.api_url}/FormasEnvio/${f.id}`, f);
  }

  deleteFormaEnvio(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/FormasEnvio/${id}`);
  }
}
