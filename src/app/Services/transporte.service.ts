import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transporte } from '../Interfaces/transporte';
@Injectable({
  providedIn: 'root',
})
export class TransporteService {
  // ttps://localhost:7045/api
  api_url = environment.api_url;

  // https://localhost:7045/api/Transporte/unidades-traffics
  constructor(private http: HttpClient) {}

  getTransportes(): Observable<Transporte[]> {
    return this.http.get<Transporte[]>(`${this.api_url}/Transporte`);
  }

  getCantidadUnidadesTraffics(): Observable<any> {
    return this.http.get<any>(`${this.api_url}/Transporte/unidades-traffics`);
  }
  getCantidadUnidadesColectivos(): Observable<any> {
    return this.http.get<any>(`${this.api_url}/Transporte/unidades-colectivos`);
  }

  // https://localhost:7045/api/Transporte/asientos-unidades-colectivos
  getAsientosUnidadesColectivos(): Observable<any> {
    return this.http.get(
      `${this.api_url}/Transporte/asientos-unidades-colectivos`
    );
  }
  // https://localhost:7045/api/Transporte/asientos-unidades-traffics
  getAsientosUnidadesTraffics(): Observable<any> {
    return this.http.get(
      `${this.api_url}/Transporte/asientos-unidades-traffics`
    );
  }

  getAsientosDisponibles(idTransporte: any) {
    return this.http.get<{ disponibles: number }>(
      `${this.api_url}/Transporte/disponibles/${idTransporte}`
    );
  }
}
