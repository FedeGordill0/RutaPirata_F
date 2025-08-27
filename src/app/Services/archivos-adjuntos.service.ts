import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ArchivosAdjuntosService {
  api_url = environment.api_url;

  constructor(private http: HttpClient) {}

  subirArchivosPorDetalle(
    idDetalleTickets: number,
    archivos: any
  ): Observable<any> {
    const formData = new FormData();
    archivos.forEach((file: any) => {
      formData.append('archivos', file); // plural
    });
    formData.append('idDetalleTickets', idDetalleTickets.toString());

    return this.http.post(`${this.api_url}/Adjuntos/subir-multiples`, formData);
  }
}
