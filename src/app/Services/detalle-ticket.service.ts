import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DetalleTicket } from '../Interfaces/detalle-ticket';

@Injectable({
  providedIn: 'root',
})
export class DetalleTicketService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  getDetalleTickets(): Observable<DetalleTicket[]> {
    return this.http.get<DetalleTicket[]>(`${this.api_url}/DetalleTicket`);
  }
  getDetalleTicketID(id: number): Observable<DetalleTicket> {
    return this.http.get<DetalleTicket>(
      `${this.api_url}/DetalleTicket/id:int?id=${id}`
    );
  }
  postDetalleTicket(dt: DetalleTicket): Observable<DetalleTicket> {
    return this.http.post<DetalleTicket>(`${this.api_url}/DetalleTicket`, dt);
  }
  putDetalleTicket(dt: DetalleTicket, id: number): Observable<DetalleTicket> {
    return this.http.put<DetalleTicket>(
      `${this.api_url}/DetalleTicket/${id}`,
      dt
    );
  }
  deleteDetalleTicket(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/DetalleTicket/${id}`);
  }
}
