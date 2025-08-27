import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormaPago } from '../Interfaces/forma-pago';
@Injectable({
  providedIn: 'root',
})
export class FormaPagoService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getFormasPago(): Observable<FormaPago[]> {
    return this.http.get<FormaPago[]>(`${this.api_url}/FormasPago`);
  }
  getFormaPagoID(id: number): Observable<FormaPago> {
    return this.http.get<FormaPago>(
      `${this.api_url}/FormasPago/id:int?id=${id}`
    );
  }
  postFormaPago(fp: FormaPago): Observable<FormaPago> {
    return this.http.post<FormaPago>(`${this.api_url}/FormasPago`, fp);
  }
  putFormaPago(fp: FormaPago): Observable<FormaPago> {
    return this.http.put<FormaPago>(`${this.api_url}/FormasPago/${fp.id}`, fp);
  }
  deleteFormaPago(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/FormasPago/${id}`);
  }
}
