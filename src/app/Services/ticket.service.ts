import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket } from '../Interfaces/ticket';
@Injectable({
  providedIn: 'root',
})
export class TicketService {
  // https://localhost:7045/api
  api_url = environment.api_url;
  baseUrl = 'https://localhost:7045/api/Tickets'; // Ajusta al endpoint correcto

  constructor(private http: HttpClient) {}

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.api_url}/Ticket`);
  }
  getTicketID(id: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.api_url}/Ticket/id:int?id=${id}`);
  }
  postTicket(t: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.api_url}/Ticket`, t);
  }
  putTicket(t: Ticket, id: number): Observable<Ticket> {
    return this.http.put<Ticket>(`${this.api_url}/Ticket/${id}`, t);
  }
  deleteTicket(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api_url}/Ticket/${id}`);
  }
  actualizarEstadoTicket(
    externalReference: string,
    nuevoEstado: number
  ): Observable<any> {
    return this.http.patch(
      `${this.baseUrl}/actualizar-estado/${externalReference}`,
      nuevoEstado
    );
  }
}
