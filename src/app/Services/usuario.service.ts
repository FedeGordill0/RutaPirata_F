import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../Interfaces/usuario';
import { environment } from '../../environments/environment';
import { JwtAuth } from '../Interfaces/jwt-auth';
import { SuscripcionPatchDTO } from '../Interfaces/suscripcion-patch-dto';
@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  // https://localhost:7045/api
  api_url = environment.api_url;

  constructor(private httpClient: HttpClient) {}
  // https://localhost:7045/api/Usuario/id:int?id=12
  getUsuarioID(id: number): Observable<Usuario> {
    return this.httpClient.get<Usuario>(
      `${this.api_url}/Usuario/id:int?id=${id}`
    );
  }
  // https://localhost:7045/api/Usuario
  registrarUsuario(u: Usuario): Observable<Usuario> {
    return this.httpClient.post<Usuario>(`${this.api_url}/Usuario`, u);
  }
  // https://localhost:7045/api/Usuario/Autenticar
  login(u: Usuario): Observable<JwtAuth> {
    return this.httpClient.post<JwtAuth>(
      `${this.api_url}/Usuario/Autenticar`,
      u
    );
  }

  patchSuscripcion(u: SuscripcionPatchDTO): Observable<SuscripcionPatchDTO> {
    return this.httpClient.patch<SuscripcionPatchDTO>(
      `${this.api_url}/Usuario/${u.id}`,
      u
    );
  }

  requestResetPassword(email: string) {
    return this.httpClient.post(
      `${this.api_url}/Usuario/request-reset-password`,
      { email }
    );
  }

  resetPassword(token: string, nuevaClave: string) {
    return this.httpClient.post(`${this.api_url}/Usuario/reset-password`, {
      token,
      nuevaClave,
    });
  }
}
